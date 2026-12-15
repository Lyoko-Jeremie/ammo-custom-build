// 离线 DNA 写读验证工具：验证 Bullet 2.82 的 .bullet 序列化对
// convex hull / compound / bvh triangle mesh / heightfield 的行为。
// 不依赖 ammo / emscripten，直接用桌面 MSVC 编译。

#include "btBulletDynamicsCommon.h"
#include "btBulletCollisionCommon.h"
#include "BulletCollision/CollisionShapes/btHeightfieldTerrainShape.h"
#include "BulletWorldImporter/btBulletWorldImporter.h"
#include "LinearMath/btSerializer.h"

#include <cmath>
#include <cstdio>
#include <filesystem>
#include <string>
#include <vector>

static const float EPS = 1e-3f;

static bool near(float a, float b) { return std::fabs(a - b) <= EPS; }
static bool nearVec(const btVector3& a, const btVector3& b)
{
	return near(a.x(), b.x()) && near(a.y(), b.y()) && near(a.z(), b.z());
}

static void printVec(const char* label, const btVector3& v)
{
	printf("    %s = (%.4f, %.4f, %.4f)\n", label, v.x(), v.y(), v.z());
}

static bool writeShape(btCollisionShape* shape, const std::string& path)
{
	btDefaultSerializer ser(0);
	ser.startSerialization();
	shape->serializeSingleShape(&ser);
	ser.finishSerialization();

	int size = ser.getCurrentBufferSize();
	FILE* f = fopen(path.c_str(), "wb");
	if (!f)
	{
		printf("  cannot open %s\n", path.c_str());
		return false;
	}
	size_t written = fwrite(ser.getBufferPointer(), 1, (size_t)size, f);
	fclose(f);
	printf("  wrote %s (%d bytes)\n", path.c_str(), size);
	return written == (size_t)size;
}

static std::vector<unsigned char> readFile(const std::string& path)
{
	FILE* f = fopen(path.c_str(), "rb");
	if (!f) return {};
	fseek(f, 0, SEEK_END);
	long n = ftell(f);
	fseek(f, 0, SEEK_SET);
	std::vector<unsigned char> data((size_t)n);
	size_t got = fread(data.data(), 1, data.size(), f);
	fclose(f);
	if (got != data.size()) return {};
	return data;
}

static bool compareAabb(btCollisionShape* a, btCollisionShape* b)
{
	btTransform id;
	id.setIdentity();
	btVector3 amin, amax, bmin, bmax;
	a->getAabb(id, amin, amax);
	b->getAabb(id, bmin, bmax);
	bool ok = nearVec(amin, bmin) && nearVec(amax, bmax);
	printf("  aabb: %s\n", ok ? "OK" : "MISMATCH");
	if (!ok)
	{
		printVec("orig min", amin);
		printVec("new  min", bmin);
		printVec("orig max", amax);
		printVec("new  max", bmax);
	}
	return ok;
}

static bool compareShape(btCollisionShape* a, btCollisionShape* b, const char* name)
{
	if (!b)
	{
		printf("  [%s] restored shape is null\n", name);
		return false;
	}
	if (a->getShapeType() != b->getShapeType())
	{
		printf("  [%s] shapeType mismatch: %d vs %d\n", name, a->getShapeType(), b->getShapeType());
		return false;
	}

	bool ok = compareAabb(a, b);

	if (btConvexHullShape* ha = dynamic_cast<btConvexHullShape*>(a))
	{
		btConvexHullShape* hb = dynamic_cast<btConvexHullShape*>(b);
		if (!hb)
		{
			printf("  [%s] convex hull type lost\n", name);
			return false;
		}
		int na = ha->getNumPoints();
		int nb = hb->getNumPoints();
		bool same = (na == nb);
		if (same)
		{
			for (int i = 0; i < na; i++)
			{
				if (!nearVec(ha->getUnscaledPoints()[i], hb->getUnscaledPoints()[i]))
				{
					same = false;
					printf("  point %d mismatch\n", i);
					printVec("orig", ha->getUnscaledPoints()[i]);
					printVec("new ", hb->getUnscaledPoints()[i]);
					break;
				}
			}
		}
		printf("  convex hull points: %d -> %d %s\n", na, nb, same ? "OK" : "MISMATCH");
		ok = ok && same;
	}

	if (btCompoundShape* ca = dynamic_cast<btCompoundShape*>(a))
	{
		btCompoundShape* cb = dynamic_cast<btCompoundShape*>(b);
		if (!cb)
		{
			printf("  [%s] compound type lost\n", name);
			return false;
		}
		int na = ca->getNumChildShapes();
		int nb = cb->getNumChildShapes();
		bool same = (na == nb);
		printf("  compound children: %d -> %d\n", na, nb);
		if (same)
		{
			for (int i = 0; i < na; i++)
			{
				if (ca->getChildShape(i)->getShapeType() != cb->getChildShape(i)->getShapeType())
				{
					same = false;
					printf("  child %d shapeType mismatch\n", i);
				}
				if (!nearVec(ca->getChildTransform(i).getOrigin(), cb->getChildTransform(i).getOrigin()))
				{
					same = false;
					printf("  child %d transform mismatch\n", i);
				}
			}
		}
		printf("  compound children match: %s\n", same ? "OK" : "MISMATCH");
		ok = ok && same;
	}

	if (btBvhTriangleMeshShape* ba = dynamic_cast<btBvhTriangleMeshShape*>(a))
	{
		btBvhTriangleMeshShape* bb = dynamic_cast<btBvhTriangleMeshShape*>(b);
		if (!bb)
		{
			printf("  [%s] bvh triangle mesh type lost\n", name);
			return false;
		}
		bool bvhOk = bb->getOptimizedBvh() != nullptr;
		printf("  bvh restored: %s\n", bvhOk ? "OK" : "NULL");
		ok = ok && bvhOk;
	}

	return ok;
}

static bool testRoundTrip(const char* name, btCollisionShape* shape)
{
	printf("=== %s ===\n", name);
	std::string path = std::string("out/") + name + ".bullet";
	if (!writeShape(shape, path)) return false;

	std::vector<unsigned char> bytes = readFile(path);
	if (bytes.empty())
	{
		printf("  failed to read back %s\n", path.c_str());
		return false;
	}

	// loadFileFromMemory 可能就地改写 buffer（endian swap），这里复制一份。
	std::vector<unsigned char> buf = bytes;
	btBulletWorldImporter imp(0);
	bool loaded = imp.loadFileFromMemory((char*)buf.data(), (int)buf.size());
	int n = imp.getNumCollisionShapes();
	printf("  load=%d shapes=%d\n", loaded ? 1 : 0, n);
	if (!loaded || n == 0)
	{
		printf("  [%s] FAILED: no shape loaded\n", name);
		return false;
	}

	bool ok = compareShape(shape, imp.getCollisionShapeByIndex(0), name);
	printf("  [%s] %s\n", name, ok ? "PASS" : "FAIL");
	return ok;
}

static bool testExpectedFailure(const char* name, btCollisionShape* shape)
{
	printf("=== %s (expected no round-trip) ===\n", name);
	std::string path = std::string("out/") + name + ".bullet";
	if (!writeShape(shape, path)) return false;

	std::vector<unsigned char> bytes = readFile(path);
	if (bytes.empty())
	{
		printf("  failed to read back %s\n", path.c_str());
		return false;
	}

	std::vector<unsigned char> buf = bytes;
	btBulletWorldImporter imp(0);
	bool loaded = imp.loadFileFromMemory((char*)buf.data(), (int)buf.size());
	int n = imp.getNumCollisionShapes();
	printf("  load=%d shapes=%d\n", loaded ? 1 : 0, n);
	bool noShape = (!loaded || n == 0);
	printf("  [%s] %s\n", name, noShape ? "PASS (expected)" : "FAIL (unexpectedly loaded)");
	return noShape;
}

static btHeightfieldTerrainShape* makeHeightfield()
{
	static float heights[16] = {
		0, 1, 2, 3,
		1, 2, 3, 4,
		2, 3, 4, 5,
		3, 4, 5, 6};
	// 4x4 高度场，Y 轴向上，float 数据
	return new btHeightfieldTerrainShape(4, 4, heights, 1.0f, 0.0f, 6.0f, 1, PHY_FLOAT, false);
}

int main()
{
	std::filesystem::create_directories("out");
	int failures = 0;

	{
		btBoxShape* box = new btBoxShape(btVector3(1, 2, 3));
		if (!testRoundTrip("box", box)) failures++;
		delete box;
	}

	{
		btSphereShape* sphere = new btSphereShape(0.75f);
		if (!testRoundTrip("sphere", sphere)) failures++;
		delete sphere;
	}

	{
		btConvexHullShape* hull = new btConvexHullShape();
		hull->addPoint(btVector3(0, 0, 0));
		hull->addPoint(btVector3(1, 0, 0));
		hull->addPoint(btVector3(0, 1, 0));
		hull->addPoint(btVector3(0, 0, 1));
		hull->addPoint(btVector3(0.5f, 0.5f, 0.5f));
		if (!testRoundTrip("convex_hull", hull)) failures++;
		delete hull;
	}

	{
		btCompoundShape* compound = new btCompoundShape();
		btBoxShape* childBox = new btBoxShape(btVector3(0.5f, 0.5f, 0.5f));
		btSphereShape* childSphere = new btSphereShape(0.5f);

		btTransform t;
		t.setIdentity();
		compound->addChildShape(t, childBox);
		t.setOrigin(btVector3(2, 0, 0));
		compound->addChildShape(t, childSphere);

		if (!testRoundTrip("compound", compound)) failures++;

		delete compound;
		delete childBox;
		delete childSphere;
	}

	{
		btTriangleMesh* mesh = new btTriangleMesh();
		mesh->addTriangle(btVector3(0, 0, 0), btVector3(1, 0, 0), btVector3(0, 1, 0));
		mesh->addTriangle(btVector3(1, 0, 0), btVector3(1, 1, 0), btVector3(0, 1, 0));
		btBvhTriangleMeshShape* bvhShape = new btBvhTriangleMeshShape(mesh, true, true);
		if (!testRoundTrip("bvh_triangle_mesh", bvhShape)) failures++;
		delete bvhShape;
		delete mesh;
	}

	{
		btHeightfieldTerrainShape* hf = makeHeightfield();
		if (!testExpectedFailure("heightfield", hf)) failures++;
		delete hf;
	}

	printf("\n%s (%d failure(s))\n", failures == 0 ? "ALL PASS" : "SOME FAILED", failures);
	return failures == 0 ? 0 : 1;
}
