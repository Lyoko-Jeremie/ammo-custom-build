/*
 * 维护提示（本文件是与 `ammo.js` 配对的权威类型声明，被 `backend/ammo/AmmoUnified.ts` 原样重导出为统一 `Ammo`）：
 * 1. 默认导出采用 `declare function Ammo` + `declare module Ammo` 声明合并，再由 `export default Ammo` 导出，
 *    使 `Ammo` 同时具有「值」（构造器等）与「命名空间类型」（`Ammo.btRigidBody` 等）两套含义。
 *    不要改成只有 `export type`/`declare namespace`，也不要移除 `export default`：消费者会失去值或类型用法，
 *    而手动 `export type aaaa = AmmoNamespace.aaaa` 转发会导致后续新增类型需要人工同步、提示也指向转发别名。
 * 2. 同目录 `ammo.js` 是运行时伴随占位模块（仅 `export default {}`，真正的 API 对象由 `AmmoLoader` 加载后通过
 *    `AmmoUnified.setAmmo(api)` 注入并用 getter/setter 转发）。不要删除或重命名 `ammo.js`，否则值导入在
 *    运行时找不到模块；也不要把统一导出模块命名为 `Ammo.ts`（Windows 大小写不敏感，会与 ammo.d.ts/ammo.js 冲突）。
 * 3. 本文件包含相对原始生成物的手工扩展：清理了不安全的宽松类型、补充 `getPointer`/`castObject`，
 *    以及末尾的模块声明合并扩展字段（btCollisionShape 的 resources/_compoundOffset/_childOffset、btRigidBody 的
 *    name/threeObject、btStridingMeshInterface 的 resources 等）。重新生成时必须重新应用并保留这些扩展，
 *    同时保持与 `backend/ammo/AmmoApi.ts`（`AmmoApi = typeof AmmoNamespace`）一致。详见
 *    `docs/enable3d-removal-analysis/06-实施记录.md` 第 6 节。
 */
import type {PhysicsObjectLike} from '../types';
export default Ammo;
declare function Ammo<T>(target?: T): Promise<T & typeof Ammo>;
declare module Ammo {
    function destroy(obj: object | number): void;
    function getPointer(obj: object | number): number;
    function _malloc(size: number): number;
    function _free(ptr: number): void;
    const HEAP8: Int8Array;
    const HEAP16: Int16Array;
    const HEAP32: Int32Array;
    const HEAPU8: Uint8Array;
    const HEAPU16: Uint16Array;
    const HEAPU32: Uint32Array;
    const HEAPF32: Float32Array;
    const HEAPF64: Float64Array;
    /** btIDebugDraw 接口类允许接入调试渲染器以可视化调试仿真。
     * 典型用例：创建调试绘制对象，用 setDebugDrawer 将其赋给 btCollisionWorld 或 btDynamicsWorld，然后调用 debugDrawWorld。
     * 实现 btIDebugDraw 接口的类至少必须实现 drawLine 方法。
     * 对于颜色参数，X、Y、Z 分量分别表示红、绿、蓝，范围均为 [0..1]
     * @remarks IDL: `interface btIDebugDraw`
     * @remarks C++: `class btIDebugDraw` (bullet/src/LinearMath/btIDebugDraw.h:28)
     */
    class btIDebugDraw {
        /** @remarks IDL: `void drawLine([Const, Ref] btVector3 from, [Const, Ref] btVector3 to, [Const, Ref] btVector3 color);`
         * @remarks C++: `void drawLine(const btVector3 &, const btVector3 &, const btVector3 &);` (bullet/src/LinearMath/btIDebugDraw.h:55)
         */
        drawLine(from: btVector3, to: btVector3, color: btVector3): void;
        /** @remarks IDL: `void drawContactPoint([Const, Ref] btVector3 pointOnB, [Const, Ref] btVector3 normalOnB, float distance, long lifeTime, [Const, Ref] btVector3 color);`
         * @remarks C++: `void drawContactPoint(const btVector3 &, const btVector3 &, btScalar, int, const btVector3 &);` (bullet/src/LinearMath/btIDebugDraw.h:97)
         */
        drawContactPoint(pointOnB: btVector3, normalOnB: btVector3, distance: number, lifeTime: number, color: btVector3): void;
        /** @remarks IDL: `void reportErrorWarning([Const] DOMString warningString);`
         * @remarks C++: `void reportErrorWarning(const char *);` (bullet/src/LinearMath/btIDebugDraw.h:99)
         */
        reportErrorWarning(warningString: string): void;
        /** @remarks IDL: `void draw3dText([Const, Ref] btVector3 location, [Const] DOMString textString);`
         * @remarks C++: `void draw3dText(const btVector3 &, const char *);` (bullet/src/LinearMath/btIDebugDraw.h:101)
         */
        draw3dText(location: btVector3, textString: string): void;
        /** @remarks IDL: `void setDebugMode(long debugMode);`
         * @remarks C++: `void setDebugMode(int);` (bullet/src/LinearMath/btIDebugDraw.h:103)
         */
        setDebugMode(debugMode: number): void;
        /** @remarks IDL: `long getDebugMode();`
         * @remarks C++: `int getDebugMode() const;` (bullet/src/LinearMath/btIDebugDraw.h:105)
         */
        getDebugMode(): number;
    }
    /**
     * C++ btIDebugDraw 的 JS 实现包装（Emscripten JSImplementation）。
     * 运行时回调由 wasm 直接传入内存地址/数值，不是 IDL 中 btVector3/string 包装对象：
     * - drawLine/drawContactPoint 的向量参数与 draw3dText 的 location 是 btVector3* 的 wasm 内存地址；
     * - reportErrorWarning/draw3dText 的字符串参数是 char* 的 wasm 内存地址（从 HEAPU8 读取 NUL 结尾字符串）。
     * 覆写这些回调时必须使用 number 签名，并与运行时绑定保持一致。
     */
    class DebugDrawer {
        constructor();
        drawLine(from: number, to: number, color: number): void;
        drawContactPoint(pointOnB: number, normalOnB: number, distance: number, lifeTime: number, color: number): void;
        reportErrorWarning(warningString: number): void;
        draw3dText(location: number, textString: number): void;
        setDebugMode(debugMode: number): void;
        getDebugMode(): number;
    }
    /** btVector3 可用于表示 3D 点和向量。
     * 它有一个未使用的 w 分量，以便 btVector3 存储在容器中时满足 16 字节对齐。此额外分量可供派生类（Quaternion？）或用户使用
     * 理想情况下，此类应替换为将数据保存在寄存器中的平台优化 SIMD 版本
     * @remarks IDL: `interface btVector3`
     * @remarks C++: `class btVector3` (bullet/src/LinearMath/btVector3.h:84)
     */
    class btVector3 {
        constructor();
        constructor(x: number, y: number, z: number);
        /** 返回向量的长度
         * @remarks IDL: `float length();`
         * @remarks C++: `btScalar length() const;` (bullet/src/LinearMath/btVector3.h:264)
         */
        length(): number;
        /** 返回 x 值
         * @remarks IDL: `float x();`
         * @remarks C++: `const btScalar & x() const;` (bullet/src/LinearMath/btVector3.h:576)
         */
        x(): number;
        /** 返回 y 值
         * @remarks IDL: `float y();`
         * @remarks C++: `const btScalar & y() const;` (bullet/src/LinearMath/btVector3.h:578)
         */
        y(): number;
        /** 返回 z 值
         * @remarks IDL: `float z();`
         * @remarks C++: `const btScalar & z() const;` (bullet/src/LinearMath/btVector3.h:580)
         */
        z(): number;
        /** 设置 x 值
         * @remarks IDL: `void setX(float x);`
         * @remarks C++: `void setX(btScalar);` (bullet/src/LinearMath/btVector3.h:568)
         */
        setX(x: number): void;
        /** 设置 y 值
         * @remarks IDL: `void setY(float y);`
         * @remarks C++: `void setY(btScalar);` (bullet/src/LinearMath/btVector3.h:570)
         */
        setY(y: number): void;
        /** 设置 z 值
         * @remarks IDL: `void setZ(float z);`
         * @remarks C++: `void setZ(btScalar);` (bullet/src/LinearMath/btVector3.h:572)
         */
        setZ(z: number): void;
        /** @remarks IDL: `void setValue(float x, float y, float z);`
         * @remarks C++: `void setValue(const btScalar &, const btScalar &, const btScalar &);` (bullet/src/LinearMath/btVector3.h:641)
         */
        setValue(x: number, y: number, z: number): void;
        /** 归一化此向量
         * x^2 + y^2 + z^2 = 1
         * @remarks IDL: `void normalize();`
         * @remarks C++: `btVector3 & normalize();` (bullet/src/LinearMath/btVector3.h:298)
         */
        normalize(): void;
        /** 返回此向量的旋转版本
         * @param wAxis 旋转所绕的轴
         * @param angle 旋转角度
         * @remarks IDL: `btVector3 rotate([Ref] btVector3 wAxis, float angle);`
         * @remarks C++: `btVector3 rotate(const btVector3 &, const btScalar) const;` (bullet/src/LinearMath/btVector3.h:349)
         */
        rotate(wAxis: btVector3, angle: number): btVector3;
        /** 返回点积
         * @param v 点积中的另一个向量
         * @remarks IDL: `float dot([Ref] btVector3 v);`
         * @remarks C++: `btScalar dot(const btVector3 &) const;` (bullet/src/LinearMath/btVector3.h:236)
         */
        dot(v: btVector3): number;
        /** 返回向量长度的平方
         * @remarks IDL: `float length2();`
         * @remarks C++: `btScalar length2() const;` (bullet/src/LinearMath/btVector3.h:258)
         */
        length2(): number;
        /** 返回此向量与另一个向量末端之间的距离
         * 这在语义上把向量当作点处理
         * @remarks IDL: `float distance([Const, Ref] btVector3 v);`
         * @remarks C++: `btScalar distance(const btVector3 &) const;` (bullet/src/LinearMath/btVector3.h:281)
         */
        distance(v: btVector3): number;
        /** 返回此向量与另一个向量末端之间距离的平方
         * 这在语义上把向量当作点处理
         * @remarks IDL: `float distance2([Const, Ref] btVector3 v);`
         * @remarks C++: `btScalar distance2(const btVector3 &) const;` (bullet/src/LinearMath/btVector3.h:277)
         */
        distance2(v: btVector3): number;
        /** 返回此向量的归一化版本
         * @remarks IDL: `btVector3 normalized();`
         * @remarks C++: `btVector3 normalized() const;` (bullet/src/LinearMath/btVector3.h:344)
         */
        normalized(): btVector3;
        /** 返回各元素取绝对值的向量
         * @remarks IDL: `btVector3 absolute();`
         * @remarks C++: `btVector3 absolute() const;` (bullet/src/LinearMath/btVector3.h:361)
         */
        absolute(): btVector3;
        /** 返回此向量与另一个向量的叉积
         * @param v 另一个向量
         * @remarks IDL: `btVector3 cross([Const, Ref] btVector3 v);`
         * @remarks C++: `btVector3 cross(const btVector3 &) const;` (bullet/src/LinearMath/btVector3.h:378)
         */
        cross(v: btVector3): btVector3;
        /** 返回此向量与另一个向量的线性插值
         * @param v 另一个向量
         * @param t 此向量与 v 的比例（t = 0 => 返回 this，t = 1 => 返回 other）
         * @remarks IDL: `btVector3 lerp([Const, Ref] btVector3 v, float t);`
         * @remarks C++: `btVector3 lerp(const btVector3 &, const btScalar &) const;` (bullet/src/LinearMath/btVector3.h:521)
         */
        lerp(v: btVector3, t: number): btVector3;
        /** 将每个元素设为当前值与另一个 btVector3 对应值的最小值
         * @param other 用于比较的另一个 btVector3
         * @remarks IDL: `void setMin([Const, Ref] btVector3 v);`
         * @remarks C++: `void setMin(const btVector3 &);` (bullet/src/LinearMath/btVector3.h:627)
         */
        setMin(v: btVector3): void;
        /** 将每个元素设为当前值与另一个 btVector3 对应值的最大值
         * @param other 用于比较的另一个 btVector3
         * @remarks IDL: `void setMax([Const, Ref] btVector3 v);`
         * @remarks C++: `void setMax(const btVector3 &);` (bullet/src/LinearMath/btVector3.h:610)
         */
        setMax(v: btVector3): void;
        /** @remarks IDL: `boolean isZero();`
         * @remarks C++: `bool isZero() const;` (bullet/src/LinearMath/btVector3.h:684)
         */
        isZero(): boolean;
        /** @remarks IDL: `boolean fuzzyZero();`
         * @remarks C++: `bool fuzzyZero() const;` (bullet/src/LinearMath/btVector3.h:689)
         */
        fuzzyZero(): boolean;
        /** @remarks IDL: `float triple([Const, Ref] btVector3 v1, [Const, Ref] btVector3 v2);`
         * @remarks C++: `btScalar triple(const btVector3 &, const btVector3 &) const;` (bullet/src/LinearMath/btVector3.h:417)
         */
        triple(v1: btVector3, v2: btVector3): number;
        /** @remarks IDL: `long closestAxis();`
         * @remarks C++: `int closestAxis() const;` (bullet/src/LinearMath/btVector3.h:486)
         */
        closestAxis(): number;
        /** @remarks IDL: `btVector3 op_mul(float x);`
         */
        op_mul(x: number): btVector3;
        /** @remarks IDL: `btVector3 op_add([Ref] btVector3 v);`
         */
        op_add(v: btVector3): btVector3;
        /** @remarks IDL: `btVector3 op_sub([Ref] btVector3 v);`
         */
        op_sub(v: btVector3): btVector3;
    }
    /** btVector3 可用于表示 3D 点和向量。
     * 它有一个未使用的 w 分量，以便 btVector3 存储在容器中时满足 16 字节对齐。此额外分量可供派生类（Quaternion？）或用户使用
     * 理想情况下，此类应替换为将数据保存在寄存器中的平台优化 SIMD 版本
     * @remarks IDL: `interface btVector4`
     * @remarks C++: `class btVector4` (bullet/src/LinearMath/btVector3.h:1077)
     */
    class btVector4 extends btVector3 {
        constructor();
        constructor(x: number, y: number, z: number, w: number);
        /** 返回 w 值
         * @remarks IDL: `float w();`
         * @remarks C++: `const btScalar & w() const;` (bullet/src/LinearMath/btVector3.h:582)
         */
        w(): number;
        /** @remarks IDL: `void setValue(float x, float y, float z, float w);`
         * @remarks C++: `void setValue(const btScalar &, const btScalar &, const btScalar &, const btScalar &);` (bullet/src/LinearMath/btVector3.h:1214)
         */
        setValue(x: number, y: number, z: number, w: number): void;
    }
    class btQuadWord {
        x(): number;
        y(): number;
        z(): number;
        w(): number;
        setX(x: number): void;
        setY(y: number): void;
        setZ(z: number): void;
        setW(w: number): void;
    }
    /** btQuaternion 实现四元数，可与 btMatrix3x3、btVector3 和 btTransform 结合进行线性代数旋转。
     * @remarks IDL: `interface btQuaternion`
     * @remarks C++: `class btQuaternion` (bullet/src/LinearMath/btQuaternion.h:48)
     */
    class btQuaternion extends btQuadWord {
        constructor(x: number, y: number, z: number, w: number);
        /** @remarks IDL: `void setValue(float x, float y, float z, float w);`
         */
        setValue(x: number, y: number, z: number, w: number): void;
        /** 使用欧拉角设置四元数
         * @param yaw 绕 Z 轴的角度
         * @param pitch 绕 Y 轴的角度
         * @param roll 绕 X 轴的角度
         * @remarks IDL: `void setEulerZYX(float z, float y, float x);`
         * @remarks C++: `void setEulerZYX(const btScalar &, const btScalar &, const btScalar &);` (bullet/src/LinearMath/btQuaternion.h:137)
         */
        setEulerZYX(z: number, y: number, x: number): void;
        /** 使用轴角表示法设置旋转
         * @param axis 旋转所绕的轴
         * @param angle 旋转的弧度大小
         * @remarks IDL: `void setRotation([Ref] btVector3 axis, float angle);`
         * @remarks C++: `void setRotation(const btVector3 &, const btScalar &);` (bullet/src/LinearMath/btQuaternion.h:105)
         */
        setRotation(axis: btVector3, angle: number): void;
        /** 归一化四元数
         * 使得 x^2 + y^2 + z^2 +w^2 = 1
         * @remarks IDL: `void normalize();`
         * @remarks C++: `btQuaternion & normalize();` (bullet/src/LinearMath/btQuaternion.h:332)
         */
        normalize(): void;
        /** 返回四元数长度的平方
         * @remarks IDL: `float length2();`
         * @remarks C++: `btScalar length2() const;` (bullet/src/LinearMath/btQuaternion.h:319)
         */
        length2(): number;
        /** 返回四元数的长度
         * @remarks IDL: `float length();`
         * @remarks C++: `btScalar length() const;` (bullet/src/LinearMath/btQuaternion.h:325)
         */
        length(): number;
        /** 返回此四元数与另一个四元数的点积
         * @param q 另一个四元数
         * @remarks IDL: `float dot([Ref] btQuaternion q);`
         * @remarks C++: `btScalar dot(const btQuaternion &) const;` (bullet/src/LinearMath/btQuaternion.h:292)
         */
        dot(q: btQuaternion): number;
        /** 返回此四元数的归一化版本
         * @remarks IDL: `btQuaternion normalized();`
         * @remarks C++: `btQuaternion normalized() const;` (bullet/src/LinearMath/btQuaternion.h:389)
         */
        normalized(): btQuaternion;
        /** 返回此四元数与另一个四元数之间球面线性插值的结果四元数
         * @param q 用于插值的另一个四元数
         * @param t 在此与 q 之间插值的比例。若 t = 0 结果为 this，若 t = 1 结果为 q。
         * Slerp 假设速度恒定进行插值。
         * @remarks IDL: `btQuaternion slerp([Const, Ref] btQuaternion q, float t);`
         * @remarks C++: `btQuaternion slerp(const btQuaternion &, const btScalar &) const;` (bullet/src/LinearMath/btQuaternion.h:527)
         */
        slerp(q: btQuaternion, t: number): btQuaternion;
        /** 返回此四元数表示的旋转轴
         * @remarks IDL: `btVector3 getAxis();`
         * @remarks C++: `btVector3 getAxis() const;` (bullet/src/LinearMath/btQuaternion.h:435)
         */
        getAxis(): btVector3;
        /** 返回此四元数的逆
         * @remarks IDL: `btQuaternion inverse();`
         * @remarks C++: `btQuaternion inverse() const;` (bullet/src/LinearMath/btQuaternion.h:446)
         */
        inverse(): btQuaternion;
        /** 使用欧拉角设置四元数
         * @param yaw 绕 Y 轴的角度
         * @param pitch 绕 X 轴的角度
         * @param roll 绕 Z 轴的角度
         * @remarks IDL: `void setEuler(float yaw, float pitch, float roll);`
         * @remarks C++: `void setEuler(const btScalar &, const btScalar &, const btScalar &);` (bullet/src/LinearMath/btQuaternion.h:117)
         */
        setEuler(yaw: number, pitch: number, roll: number): void;
        /** @remarks IDL: `float getW();`
         * @remarks C++: `const btScalar & getW() const;` (bullet/src/LinearMath/btQuaternion.h:561)
         */
        getW(): number;
        /** @todo 记录此内容及其用途
         * @remarks IDL: `btQuaternion farthest([Const, Ref] btQuaternion qd);`
         * @remarks C++: `btQuaternion farthest(const btQuaternion &) const;` (bullet/src/LinearMath/btQuaternion.h:501)
         */
        farthest(qd: btQuaternion): btQuaternion;
        /** @todo 记录此内容及其用途
         * @remarks IDL: `btQuaternion nearest([Const, Ref] btQuaternion qd);`
         * @remarks C++: `btQuaternion nearest(const btQuaternion &) const;` (bullet/src/LinearMath/btQuaternion.h:512)
         */
        nearest(qd: btQuaternion): btQuaternion;
        /** 返回此四元数表示的旋转角
         * @remarks IDL: `float getAngle();`
         * @remarks C++: `btScalar getAngle() const;` (bullet/src/LinearMath/btQuaternion.h:415)
         */
        getAngle(): number;
        /** 返回此四元数表示的旋转沿最短路径的角
         * @remarks IDL: `float getAngleShortestPath();`
         * @remarks C++: `btScalar getAngleShortestPath() const;` (bullet/src/LinearMath/btQuaternion.h:422)
         */
        getAngleShortestPath(): number;
        /** 返回此四元数与另一个四元数之间的***半***角
         * @param q 另一个四元数
         * @remarks IDL: `float angle([Ref] btQuaternion q);`
         * @remarks C++: `btScalar angle(const btQuaternion &) const;` (bullet/src/LinearMath/btQuaternion.h:395)
         */
        angle(q: btQuaternion): number;
        /** 返回此四元数与另一个四元数之间沿最短路径的夹角
         * @param q 另一个四元数
         * @remarks IDL: `float angleShortestPath([Ref] btQuaternion q);`
         * @remarks C++: `btScalar angleShortestPath(const btQuaternion &) const;` (bullet/src/LinearMath/btQuaternion.h:404)
         */
        angleShortestPath(q: btQuaternion): number;
        /** 返回此四元数与另一个四元数的和
         * @param q2 另一个四元数
         * @remarks IDL: `btQuaternion op_add([Ref] btQuaternion q);`
         * @remarks C++: `btQuaternion operator+(const btQuaternion &) const;` (bullet/src/LinearMath/btQuaternion.h:460)
         */
        op_add(q: btQuaternion): btQuaternion;
        /** 返回此四元数与另一个四元数的差
         * @param q2 另一个四元数
         * @remarks IDL: `btQuaternion op_sub([Ref] btQuaternion q);`
         * @remarks C++: `btQuaternion operator-(const btQuaternion &) const;` (bullet/src/LinearMath/btQuaternion.h:475)
         */
        op_sub(q: btQuaternion): btQuaternion;
        /** 返回此四元数的缩放版本
         * @param s 缩放因子
         * @remarks IDL: `btQuaternion op_mul(float s);`
         * @remarks C++: `btQuaternion operator*(const btScalar &) const;` (bullet/src/LinearMath/btQuaternion.h:358)
         */
        op_mul(s: number): btQuaternion;
        /** @remarks IDL: `btQuaternion op_mulq([Ref] btQuaternion q);`
         */
        op_mulq(q: btQuaternion): btQuaternion;
        /** 返回此四元数的逆缩放版本
         * @param s 逆缩放因子
         * @remarks IDL: `btQuaternion op_div(float s);`
         * @remarks C++: `btQuaternion operator/(const btScalar &) const;` (bullet/src/LinearMath/btQuaternion.h:374)
         */
        op_div(s: number): btQuaternion;
    }
    /** btMatrix3x3 类实现 3x3 旋转矩阵，可与 btQuaternion、btTransform 和 btVector3 结合进行线性代数运算。
     * 确保只包含不带缩放的纯正交矩阵。
     * @remarks IDL: `interface btMatrix3x3`
     * @remarks C++: `class btMatrix3x3` (bullet/src/LinearMath/btMatrix3x3.h:48)
     */
    class btMatrix3x3 {
        /** 从绕 ZYX 轴的欧拉角 YPR 设置矩阵
         * @param eulerX 绕 X 轴的滚转角
         * @param eulerY 绕 Y 轴的俯仰角
         * @param eulerZ 绕 Z 轴的偏航角
         *
         * 这些角度用于生成旋转矩阵。欧拉
         * 角度按 ZYX 顺序应用。即向量首先被旋转
         * 依次绕 X、Y、Z 轴
         * @remarks IDL: `void setEulerZYX(float ex, float ey, float ez);`
         * @remarks C++: `void setEulerZYX(btScalar, btScalar, btScalar);` (bullet/src/LinearMath/btMatrix3x3.h:298)
         */
        setEulerZYX(ex: number, ey: number, ez: number): void;
        /** 以四元数形式获取矩阵
         * @param q 将要设置的四元数
         * @remarks IDL: `void getRotation([Ref] btQuaternion q);`
         * @remarks C++: `void getRotation(btQuaternion &) const;` (bullet/src/LinearMath/btMatrix3x3.h:400)
         */
        getRotation(q: btQuaternion): void;
        /** 以向量形式获取矩阵的一行
         * @param i 行号，从 0 开始索引
         * @remarks IDL: `btVector3 getRow(long y);`
         * @remarks C++: `const btVector3 & getRow(int) const;` (bullet/src/LinearMath/btMatrix3x3.h:142)
         */
        getRow(y: number): btVector3;
        /** 以向量形式获取矩阵的一列
         * @param i 列号，从 0 开始索引
         * @remarks IDL: `btVector3 getColumn(long i);`
         * @remarks C++: `btVector3 getColumn(int) const;` (bullet/src/LinearMath/btMatrix3x3.h:134)
         */
        getColumn(i: number): btVector3;
        /** 从四元数设置矩阵
         * @param q 要匹配的四元数
         * @remarks IDL: `void setRotation([Const, Ref] btQuaternion q);`
         * @remarks C++: `void setRotation(const btQuaternion &);` (bullet/src/LinearMath/btMatrix3x3.h:209)
         */
        setRotation(q: btQuaternion): void;
        /** 返回矩阵的行列式
         * @remarks IDL: `float determinant();`
         * @remarks C++: `btScalar determinant() const;` (bullet/src/LinearMath/btMatrix3x3.h:603)
         */
        determinant(): number;
        /** 返回矩阵的转置
         * @remarks IDL: `btMatrix3x3 transpose();`
         * @remarks C++: `btMatrix3x3 transpose() const;` (bullet/src/LinearMath/btMatrix3x3.h:609)
         */
        transpose(): btMatrix3x3;
        /** 返回矩阵的逆
         * @remarks IDL: `btMatrix3x3 inverse();`
         * @remarks C++: `btMatrix3x3 inverse() const;` (bullet/src/LinearMath/btMatrix3x3.h:611)
         */
        inverse(): btMatrix3x3;
    }
    /** btTransform 类支持仅含平移和旋转、不含缩放/错切的刚体变换。
     * 它可以与 btVector3、btQuaternion 和 btMatrix3x3 线性代数类结合使用。
     * @remarks IDL: `interface btTransform`
     * @remarks C++: `class btTransform` (bullet/src/LinearMath/btTransform.h:34)
     */
    class btTransform {
        constructor();
        constructor(q: btQuaternion, v: btVector3);
        /** 将此变换设为单位变换
         * @remarks IDL: `void setIdentity();`
         * @remarks C++: `void setIdentity();` (bullet/src/LinearMath/btTransform.h:172)
         */
        setIdentity(): void;
        /** 设置平移元素
         * @param origin 用于设置平移的向量
         * @remarks IDL: `void setOrigin([Ref] btVector3 origin);`
         * @remarks C++: `void setOrigin(const btVector3 &);` (bullet/src/LinearMath/btTransform.h:150)
         */
        setOrigin(origin: btVector3): void;
        /** 使用 btQuaternion 设置旋转元素
         * @remarks IDL: `void setRotation([Ref] btQuaternion rotation);`
         * @remarks C++: `void setRotation(const btQuaternion &);` (bullet/src/LinearMath/btTransform.h:165)
         */
        setRotation(rotation: btQuaternion): void;
        /** 返回原点的平移向量
         * @remarks IDL: `btVector3 getOrigin();`
         * @remarks C++: `btVector3 & getOrigin();` (bullet/src/LinearMath/btTransform.h:117)
         */
        getOrigin(): btVector3;
        /** 返回表示该旋转的四元数
         * @remarks IDL: `btQuaternion getRotation();`
         * @remarks C++: `btQuaternion getRotation() const;` (bullet/src/LinearMath/btTransform.h:122)
         */
        getRotation(): btQuaternion;
        /** 返回旋转的基矩阵
         * @remarks IDL: `btMatrix3x3 getBasis();`
         * @remarks C++: `btMatrix3x3 & getBasis();` (bullet/src/LinearMath/btTransform.h:112)
         */
        getBasis(): btMatrix3x3;
        /** 从数组设置
         * @param m 指向 15 元素数组的指针（12 个旋转分量（行主序，右侧补 1）和 3 个平移分量
         * @remarks IDL: `void setFromOpenGLMatrix(float[] m);`
         * @remarks C++: `void setFromOpenGLMatrix(const btScalar *);` (bullet/src/LinearMath/btTransform.h:131)
         */
        setFromOpenGLMatrix(m: ReadonlyArray<number>): void;
        /** 填充数组表示
         * @param m 指向 15 元素数组的指针（12 个旋转分量（行主序，右侧补 1）和 3 个平移分量
         * @remarks IDL: `void getOpenGLMatrix(float[] m);`
         * @remarks C++: `void getOpenGLMatrix(btScalar *) const;` (bullet/src/LinearMath/btTransform.h:139)
         */
        getOpenGLMatrix(m: ReadonlyArray<number>): void;
        /** 使用 btMatrix3x3 设置旋转元素
         * @remarks IDL: `void setBasis([Const, Ref] btMatrix3x3 basis);`
         * @remarks C++: `void setBasis(const btMatrix3x3 &);` (bullet/src/LinearMath/btTransform.h:159)
         */
        setBasis(basis: btMatrix3x3): void;
        /** 将当前变换设置为两个变换的乘积
         * @param t1 变换 1
         * @param t2 变换 2
         * This = Transform1 * Transform2
         * @remarks IDL: `void mult([Const, Ref] btTransform t1, [Const, Ref] btTransform t2);`
         * @remarks C++: `void mult(const btTransform &, const btTransform &);` (bullet/src/LinearMath/btTransform.h:81)
         */
        mult(t1: btTransform, t2: btTransform): void;
        /** 返回此变换的逆与另一个变换的乘积
         * @param t 另一个变换
         * 返回 this.inverse() * the other
         * @remarks IDL: `btTransform inverseTimes([Const, Ref] btTransform t);`
         * @remarks C++: `btTransform inverseTimes(const btTransform &) const;` (bullet/src/LinearMath/btTransform.h:197)
         */
        inverseTimes(t: btTransform): btTransform;
        /** 返回此变换的逆
         * @remarks IDL: `btTransform inverse();`
         * @remarks C++: `btTransform inverse() const;` (bullet/src/LinearMath/btTransform.h:188)
         */
        inverse(): btTransform;
        /** @remarks IDL: `btVector3 invXform([Const, Ref] btVector3 inVec);`
         * @remarks C++: `btVector3 invXform(const btVector3 &) const;` (bullet/src/LinearMath/btTransform.h:155)
         */
        invXform(inVec: btVector3): btVector3;
        /** 返回向量的变换
         * @remarks IDL: `btTransform op_mul([Ref] btTransform t);`
         * @remarks C++: `btVector3 operator*(const btVector3 &) const;` (bullet/src/LinearMath/btTransform.h:100)
         */
        op_mul(t: btTransform): btTransform;
    }
    /** btMotionState 接口类允许动力学世界将更新后的世界变换与图形同步并插值
     * 为优化起见，可能只同步移动的物体（使用 setWorldPosition/setWorldOrientation）
     * @remarks IDL: `interface btMotionState`
     * @remarks C++: `class btMotionState` (bullet/src/LinearMath/btMotionState.h:23)
     */
    class btMotionState {
        /** @remarks IDL: `void getWorldTransform([Ref] btTransform worldTrans);`
         * @remarks C++: `void getWorldTransform(btTransform &) const;` (bullet/src/LinearMath/btMotionState.h:32)
         */
        getWorldTransform(worldTrans: btTransform): void;
        /** Bullet 仅对活动物体调用世界变换的更新
         * @remarks IDL: `void setWorldTransform([Ref] btTransform worldTrans);`
         * @remarks C++: `void setWorldTransform(const btTransform &);` (bullet/src/LinearMath/btMotionState.h:35)
         */
        setWorldTransform(worldTrans: btTransform): void;
    }
    class MotionState {
        constructor();
        getWorldTransform(worldTrans: btTransform): void;
        setWorldTransform(worldTrans: btTransform): void;
    }
    class btDefaultMotionState extends btMotionState {
        constructor(startTrans?: btTransform, centerOfMassOffset?: btTransform);
        get_m_graphicsWorldTrans(): btTransform;
        set_m_graphicsWorldTrans(m_graphicsWorldTrans: btTransform): void;
        m_graphicsWorldTrans: btTransform;
    }
    /** btCollisionObject 可用于管理碰撞检测对象。
     * btCollisionObject 维护碰撞检测所需的全部信息：形状、变换和 AABB 代理。
     * 它们可以添加到 btCollisionWorld。
     * @remarks IDL: `interface btCollisionObject`
     * @remarks C++: `class btCollisionObject` (bullet/src/BulletCollision/CollisionDispatch/btCollisionObject.h:35)
     */
    class btCollisionObject {
        /** @remarks IDL: `void setAnisotropicFriction([Const, Ref] btVector3 anisotropicFriction, long frictionMode);`
         */
        setAnisotropicFriction(anisotropicFriction: btVector3, frictionMode: number): void;
        /** @remarks IDL: `btCollisionShape getCollisionShape();`
         */
        getCollisionShape(): btCollisionShape;
        /** @remarks IDL: `void setContactProcessingThreshold(float contactProcessingThreshold);`
         */
        setContactProcessingThreshold(contactProcessingThreshold: number): void;
        /** @remarks IDL: `void setActivationState(long newState);`
         */
        setActivationState(newState: number): void;
        /** @remarks IDL: `void forceActivationState(long newState);`
         */
        forceActivationState(newState: number): void;
        /** @remarks IDL: `void activate(optional boolean forceActivation);`
         */
        activate(forceActivation?: boolean): void;
        /** @remarks IDL: `boolean isActive();`
         */
        isActive(): boolean;
        /** @remarks IDL: `boolean isKinematicObject();`
         */
        isKinematicObject(): boolean;
        /** @remarks IDL: `boolean isStaticObject();`
         */
        isStaticObject(): boolean;
        /** @remarks IDL: `boolean isStaticOrKinematicObject();`
         */
        isStaticOrKinematicObject(): boolean;
        /** @remarks IDL: `float getRestitution();`
         */
        getRestitution(): number;
        /** @remarks IDL: `float getFriction();`
         */
        getFriction(): number;
        /** @remarks IDL: `float getRollingFriction();`
         */
        getRollingFriction(): number;
        /** @remarks IDL: `void setRestitution(float rest);`
         */
        setRestitution(rest: number): void;
        /** @remarks IDL: `void setFriction(float frict);`
         */
        setFriction(frict: number): void;
        /** @remarks IDL: `void setRollingFriction(float frict);`
         */
        setRollingFriction(frict: number): void;
        /** @remarks IDL: `btTransform getWorldTransform();`
         */
        getWorldTransform(): btTransform;
        /** @remarks IDL: `long getCollisionFlags();`
         */
        getCollisionFlags(): number;
        /** @remarks IDL: `void setCollisionFlags(long flags);`
         */
        setCollisionFlags(flags: number): void;
        /** @remarks IDL: `void setWorldTransform([Const,Ref] btTransform worldTrans);`
         */
        setWorldTransform(worldTrans: btTransform): void;
        /** @remarks IDL: `btTransform getInterpolationWorldTransform();`
         */
        getInterpolationWorldTransform(): btTransform;
        /** @remarks IDL: `void setInterpolationWorldTransform([Const, Ref] btTransform trans);`
         */
        setInterpolationWorldTransform(trans: btTransform): void;
        /** @remarks IDL: `void setInterpolationLinearVelocity([Const, Ref] btVector3 linvel);`
         */
        setInterpolationLinearVelocity(linvel: btVector3): void;
        /** @remarks IDL: `void setInterpolationAngularVelocity([Const, Ref] btVector3 angvel);`
         */
        setInterpolationAngularVelocity(angvel: btVector3): void;
        /** @remarks IDL: `btVector3 getInterpolationLinearVelocity();`
         */
        getInterpolationLinearVelocity(): btVector3;
        /** @remarks IDL: `btVector3 getInterpolationAngularVelocity();`
         */
        getInterpolationAngularVelocity(): btVector3;
        /** @remarks IDL: `void setCollisionShape(btCollisionShape collisionShape);`
         */
        setCollisionShape(collisionShape: btCollisionShape): void;
        /** @remarks IDL: `void setCcdMotionThreshold (float ccdMotionThreshold);`
         */
        setCcdMotionThreshold(ccdMotionThreshold: number): void;
        /** @remarks IDL: `void setCcdSweptSphereRadius (float radius);`
         */
        setCcdSweptSphereRadius(radius: number): void;
        /** @remarks IDL: `long getUserIndex();`
         */
        getUserIndex(): number;
        /** @remarks IDL: `void setUserIndex(long index);`
         */
        setUserIndex(index: number): void;
        /** @remarks IDL: `VoidPtr getUserPointer();`
         */
        getUserPointer(): unknown;
        /** @remarks IDL: `void setUserPointer(VoidPtr userPointer);`
         */
        setUserPointer(userPointer: unknown): void;
        /** @remarks IDL: `btBroadphaseProxy getBroadphaseHandle();`
         */
        getBroadphaseHandle(): btBroadphaseProxy;
    }
    /** @remarks IDL: `interface btCollisionObjectWrapper`
     * @remarks C++: `class btCollisionObjectWrapper` (bullet/src/BulletCollision/CollisionDispatch/btCollisionObjectWrapper.h:16)
     */
    class btCollisionObjectWrapper {
        /** @remarks IDL: `btTransform getWorldTransform();`
         */
        getWorldTransform(): btTransform;
        /** @remarks IDL: `btCollisionObject getCollisionObject();`
         */
        getCollisionObject(): btCollisionObject;
        /** @remarks IDL: `btCollisionShape getCollisionShape();`
         */
        getCollisionShape(): btCollisionShape;
    }
    /** @remarks IDL: `interface LocalRayResult`
     * @remarks C++: `class LocalRayResult` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:183)
     */
    class LocalRayResult {
        get_m_collisionObject(): btCollisionObject;
        set_m_collisionObject(m_collisionObject: btCollisionObject): void;
        /** @remarks IDL: `attribute btCollisionObject m_collisionObject;`
         * @remarks C++: `const btCollisionObject * m_collisionObject;` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:196)
         */
        m_collisionObject: btCollisionObject;
        get_m_hitNormalLocal(): btVector3;
        set_m_hitNormalLocal(m_hitNormalLocal: btVector3): void;
        /** @remarks IDL: `attribute btVector3 m_hitNormalLocal;`
         * @remarks C++: `btVector3 m_hitNormalLocal;` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:198)
         */
        m_hitNormalLocal: btVector3;
        get_m_hitFraction(): number;
        set_m_hitFraction(m_hitFraction: number): void;
        /** @remarks IDL: `attribute float m_hitFraction;`
         * @remarks C++: `btScalar m_hitFraction;` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:199)
         */
        m_hitFraction: number;
    }
    /** RayResultCallback 用于报告新的射线检测结果
     * @remarks IDL: `interface RayResultCallback`
     * @remarks C++: `class RayResultCallback` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:204)
     */
    class RayResultCallback {
        /** @remarks IDL: `float addSingleResult([Ref] LocalRayResult rayResult, boolean normalInWorldSpace);`
         * @remarks C++: `btScalar addSingleResult(LocalRayResult &, bool);` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:239)
         */
        addSingleResult(rayResult: LocalRayResult, normalInWorldSpace: boolean): number;
        /** @remarks IDL: `boolean hasHit();`
         * @remarks C++: `bool hasHit() const;` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:216)
         */
        hasHit(): boolean;
        get_m_collisionFilterGroup(): number;
        set_m_collisionFilterGroup(m_collisionFilterGroup: number): void;
        /** @remarks IDL: `attribute short m_collisionFilterGroup;`
         * @remarks C++: `short m_collisionFilterGroup;` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:208)
         */
        m_collisionFilterGroup: number;
        get_m_collisionFilterMask(): number;
        set_m_collisionFilterMask(m_collisionFilterMask: number): void;
        /** @remarks IDL: `attribute short m_collisionFilterMask;`
         * @remarks C++: `short m_collisionFilterMask;` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:209)
         */
        m_collisionFilterMask: number;
        get_m_closestHitFraction(): number;
        set_m_closestHitFraction(m_closestHitFraction: number): void;
        /** @remarks IDL: `attribute float m_closestHitFraction;`
         * @remarks C++: `btScalar m_closestHitFraction;` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:206)
         */
        m_closestHitFraction: number;
        get_m_collisionObject(): btCollisionObject;
        set_m_collisionObject(m_collisionObject: btCollisionObject): void;
        /** @remarks IDL: `attribute btCollisionObject m_collisionObject;`
         * @remarks C++: `const btCollisionObject * m_collisionObject;` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:207)
         */
        m_collisionObject: btCollisionObject;
        get_m_flags(): number;
        set_m_flags(m_flags: number): void;
        /** @BP Mod - 自定义标志，目前用于在三角网格上启用背面剔除，参见 btRaycastCallback.h。在此处的 m_flags 上应用该文件中定义的任意 EFlags 即可生效。
         * @remarks IDL: `attribute unsigned long m_flags;`
         * @remarks C++: `unsigned int m_flags;` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:211)
         */
        m_flags: number;
    }
    class ConcreteRayResultCallback {
        constructor();
        addSingleResult(rayResult: LocalRayResult, normalInWorldSpace: boolean): number;
    }
    /** RayResultCallback 用于报告新的射线检测结果
     * @remarks IDL: `interface ClosestRayResultCallback`
     * @remarks C++: `class ClosestRayResultCallback` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:242)
     */
    class ClosestRayResultCallback extends RayResultCallback {
        constructor(from: btVector3, to: btVector3);
        get_m_rayFromWorld(): btVector3;
        set_m_rayFromWorld(m_rayFromWorld: btVector3): void;
        /** 用于根据 hitFraction 计算 hitPointWorld
         * @remarks IDL: `attribute btVector3 m_rayFromWorld;`
         * @remarks C++: `btVector3 m_rayFromWorld;` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:250)
         */
        m_rayFromWorld: btVector3;
        get_m_rayToWorld(): btVector3;
        set_m_rayToWorld(m_rayToWorld: btVector3): void;
        /** @remarks IDL: `attribute btVector3 m_rayToWorld;`
         * @remarks C++: `btVector3 m_rayToWorld;` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:251)
         */
        m_rayToWorld: btVector3;
        get_m_hitNormalWorld(): btVector3;
        set_m_hitNormalWorld(m_hitNormalWorld: btVector3): void;
        /** @remarks IDL: `attribute btVector3 m_hitNormalWorld;`
         * @remarks C++: `btVector3 m_hitNormalWorld;` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:253)
         */
        m_hitNormalWorld: btVector3;
        get_m_hitPointWorld(): btVector3;
        set_m_hitPointWorld(m_hitPointWorld: btVector3): void;
        /** @remarks IDL: `attribute btVector3 m_hitPointWorld;`
         * @remarks C++: `btVector3 m_hitPointWorld;` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:254)
         */
        m_hitPointWorld: btVector3;
    }
    class btConstCollisionObjectArray {
        size(): number;
        at(n: number): btCollisionObject;
    }
    class btCollisionObjectArray {
        size(): number;
        at(n: number): btCollisionObject;
    }
    class btScalarArray {
        size(): number;
        at(n: number): number;
    }
    /** RayResultCallback 用于报告新的射线检测结果
     * @remarks IDL: `interface AllHitsRayResultCallback`
     * @remarks C++: `class AllHitsRayResultCallback` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:276)
     */
    class AllHitsRayResultCallback extends RayResultCallback {
        constructor(from: btVector3, to: btVector3);
        get_m_collisionObjects(): btConstCollisionObjectArray;
        set_m_collisionObjects(m_collisionObjects: btConstCollisionObjectArray): void;
        /** @remarks IDL: `attribute btConstCollisionObjectArray m_collisionObjects;`
         * @remarks C++: `btAlignedObjectArray<const btCollisionObject *> m_collisionObjects;` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:284)
         */
        m_collisionObjects: btConstCollisionObjectArray;
        get_m_rayFromWorld(): btVector3;
        set_m_rayFromWorld(m_rayFromWorld: btVector3): void;
        /** 用于根据 hitFraction 计算 hitPointWorld
         * @remarks IDL: `attribute btVector3 m_rayFromWorld;`
         * @remarks C++: `btVector3 m_rayFromWorld;` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:286)
         */
        m_rayFromWorld: btVector3;
        get_m_rayToWorld(): btVector3;
        set_m_rayToWorld(m_rayToWorld: btVector3): void;
        /** @remarks IDL: `attribute btVector3 m_rayToWorld;`
         * @remarks C++: `btVector3 m_rayToWorld;` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:287)
         */
        m_rayToWorld: btVector3;
        get_m_hitNormalWorld(): btVector3Array;
        set_m_hitNormalWorld(m_hitNormalWorld: btVector3Array): void;
        /** @remarks IDL: `attribute btVector3Array m_hitNormalWorld;`
         * @remarks C++: `btAlignedObjectArray<btVector3> m_hitNormalWorld;` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:289)
         */
        m_hitNormalWorld: btVector3Array;
        get_m_hitPointWorld(): btVector3Array;
        set_m_hitPointWorld(m_hitPointWorld: btVector3Array): void;
        /** @remarks IDL: `attribute btVector3Array m_hitPointWorld;`
         * @remarks C++: `btAlignedObjectArray<btVector3> m_hitPointWorld;` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:290)
         */
        m_hitPointWorld: btVector3Array;
        get_m_hitFractions(): btScalarArray;
        set_m_hitFractions(m_hitFractions: btScalarArray): void;
        /** @remarks IDL: `attribute btScalarArray m_hitFractions;`
         * @remarks C++: `btAlignedObjectArray<btScalar> m_hitFractions;` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:291)
         */
        m_hitFractions: btScalarArray;
    }
    /** ManifoldContactPoint 收集并维护持久接触点。
     * 用于改善刚体动力学响应的稳定性和性能。
     * @remarks IDL: `interface btManifoldPoint`
     * @remarks C++: `class btManifoldPoint` (bullet/src/BulletCollision/NarrowPhaseCollision/btManifoldPoint.h:42)
     */
    class btManifoldPoint {
        /** @remarks IDL: `btVector3 getPositionWorldOnA();`
         * @remarks C++: `const btVector3 & getPositionWorldOnA() const;` (bullet/src/BulletCollision/NarrowPhaseCollision/btManifoldPoint.h:131)
         */
        getPositionWorldOnA(): btVector3;
        /** @remarks IDL: `btVector3 getPositionWorldOnB();`
         * @remarks C++: `const btVector3 & getPositionWorldOnB() const;` (bullet/src/BulletCollision/NarrowPhaseCollision/btManifoldPoint.h:136)
         */
        getPositionWorldOnB(): btVector3;
        /** 它返回最近一次施加的冲量，用于满足约束求解器的接触约束
         * @remarks IDL: `double getAppliedImpulse();`
         * @remarks C++: `btScalar getAppliedImpulse() const;` (bullet/src/BulletCollision/NarrowPhaseCollision/btManifoldPoint.h:147)
         */
        getAppliedImpulse(): number;
        /** @remarks IDL: `double getDistance();`
         * @remarks C++: `btScalar getDistance() const;` (bullet/src/BulletCollision/NarrowPhaseCollision/btManifoldPoint.h:122)
         */
        getDistance(): number;
        get_m_localPointA(): btVector3;
        set_m_localPointA(m_localPointA: btVector3): void;
        /** @remarks IDL: `attribute btVector3 m_localPointA;`
         * @remarks C++: `btVector3 m_localPointA;` (bullet/src/BulletCollision/NarrowPhaseCollision/btManifoldPoint.h:85)
         */
        m_localPointA: btVector3;
        get_m_localPointB(): btVector3;
        set_m_localPointB(m_localPointB: btVector3): void;
        /** @remarks IDL: `attribute btVector3 m_localPointB;`
         * @remarks C++: `btVector3 m_localPointB;` (bullet/src/BulletCollision/NarrowPhaseCollision/btManifoldPoint.h:86)
         */
        m_localPointB: btVector3;
        get_m_positionWorldOnB(): btVector3;
        set_m_positionWorldOnB(m_positionWorldOnB: btVector3): void;
        /** @remarks IDL: `attribute btVector3 m_positionWorldOnB;`
         * @remarks C++: `btVector3 m_positionWorldOnB;` (bullet/src/BulletCollision/NarrowPhaseCollision/btManifoldPoint.h:87)
         */
        m_positionWorldOnB: btVector3;
        get_m_positionWorldOnA(): btVector3;
        set_m_positionWorldOnA(m_positionWorldOnA: btVector3): void;
        /** m_positionWorldOnA 是冗余信息，参见 getPositionWorldOnA()，但为清晰起见保留
         * @remarks IDL: `attribute btVector3 m_positionWorldOnA;`
         * @remarks C++: `btVector3 m_positionWorldOnA;` (bullet/src/BulletCollision/NarrowPhaseCollision/btManifoldPoint.h:89)
         */
        m_positionWorldOnA: btVector3;
        get_m_normalWorldOnB(): btVector3;
        set_m_normalWorldOnB(m_normalWorldOnB: btVector3): void;
        /** @remarks IDL: `attribute btVector3 m_normalWorldOnB;`
         * @remarks C++: `btVector3 m_normalWorldOnB;` (bullet/src/BulletCollision/NarrowPhaseCollision/btManifoldPoint.h:90)
         */
        m_normalWorldOnB: btVector3;
        get_m_userPersistentData(): unknown;
        set_m_userPersistentData(m_userPersistentData: unknown): void;
        /** @remarks IDL: `attribute 任意 m_userPersistentData;`
         * @remarks C++: `void * m_userPersistentData;` (bullet/src/BulletCollision/NarrowPhaseCollision/btManifoldPoint.h:103)
         */
        m_userPersistentData: unknown;
    }
    /** ContactResultCallback 用于报告接触点
     * @remarks IDL: `interface ContactResultCallback`
     * @remarks C++: `class ContactResultCallback` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:411)
     */
    class ContactResultCallback {
        /** @remarks IDL: `float addSingleResult([Ref] btManifoldPoint cp, [Const] btCollisionObjectWrapper colObj0Wrap, long partId0, long index0, [Const] btCollisionObjectWrapper colObj1Wrap, long partId1, long index1);`
         * @remarks C++: `btScalar addSingleResult(btManifoldPoint &, const btCollisionObjectWrapper *, int, int, const btCollisionObjectWrapper *, int, int);` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:433)
         */
        addSingleResult(cp: btManifoldPoint, colObj0Wrap: btCollisionObjectWrapper, partId0: number, index0: number, colObj1Wrap: btCollisionObjectWrapper, partId1: number, index1: number): number;
    }
    class ConcreteContactResultCallback {
        constructor();
        addSingleResult(cp: btManifoldPoint, colObj0Wrap: btCollisionObjectWrapper, partId0: number, index0: number, colObj1Wrap: btCollisionObjectWrapper, partId1: number, index1: number): number;
    }
    /** LocalShapeInfo 为复杂形状提供额外信息
     * 目前仅提供 btTriangleMeshShape，因此它只包含 triangleIndex 和 subpart
     * @remarks IDL: `interface LocalShapeInfo`
     * @remarks C++: `class LocalShapeInfo` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:174)
     */
    class LocalShapeInfo {
        get_m_shapePart(): number;
        set_m_shapePart(m_shapePart: number): void;
        /** @remarks IDL: `attribute long m_shapePart;`
         * @remarks C++: `int m_shapePart;` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:176)
         */
        m_shapePart: number;
        get_m_triangleIndex(): number;
        set_m_triangleIndex(m_triangleIndex: number): void;
        /** @remarks IDL: `attribute long m_triangleIndex;`
         * @remarks C++: `int m_triangleIndex;` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:177)
         */
        m_triangleIndex: number;
    }
    class LocalConvexResult {
        constructor(hitCollisionObject: btCollisionObject, localShapeInfo: LocalShapeInfo, hitNormalLocal: btVector3, hitPointLocal: btVector3, hitFraction: number);
        get_m_hitCollisionObject(): btCollisionObject;
        set_m_hitCollisionObject(m_hitCollisionObject: btCollisionObject): void;
        m_hitCollisionObject: btCollisionObject;
        get_m_localShapeInfo(): LocalShapeInfo;
        set_m_localShapeInfo(m_localShapeInfo: LocalShapeInfo): void;
        m_localShapeInfo: LocalShapeInfo;
        get_m_hitNormalLocal(): btVector3;
        set_m_hitNormalLocal(m_hitNormalLocal: btVector3): void;
        m_hitNormalLocal: btVector3;
        get_m_hitPointLocal(): btVector3;
        set_m_hitPointLocal(m_hitPointLocal: btVector3): void;
        m_hitPointLocal: btVector3;
        get_m_hitFraction(): number;
        set_m_hitFraction(m_hitFraction: number): void;
        m_hitFraction: number;
    }
    /** RayResultCallback 用于报告新的射线检测结果
     * @remarks IDL: `interface ConvexResultCallback`
     * @remarks C++: `class ConvexResultCallback` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:340)
     */
    class ConvexResultCallback {
        /** @remarks IDL: `boolean hasHit();`
         * @remarks C++: `bool hasHit() const;` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:357)
         */
        hasHit(): boolean;
        get_m_collisionFilterGroup(): number;
        set_m_collisionFilterGroup(m_collisionFilterGroup: number): void;
        /** @remarks IDL: `attribute short m_collisionFilterGroup;`
         * @remarks C++: `short m_collisionFilterGroup;` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:343)
         */
        m_collisionFilterGroup: number;
        get_m_collisionFilterMask(): number;
        set_m_collisionFilterMask(m_collisionFilterMask: number): void;
        /** @remarks IDL: `attribute short m_collisionFilterMask;`
         * @remarks C++: `short m_collisionFilterMask;` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:344)
         */
        m_collisionFilterMask: number;
        get_m_closestHitFraction(): number;
        set_m_closestHitFraction(m_closestHitFraction: number): void;
        /** @remarks IDL: `attribute float m_closestHitFraction;`
         * @remarks C++: `btScalar m_closestHitFraction;` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:342)
         */
        m_closestHitFraction: number;
    }
    /** RayResultCallback 用于报告新的射线检测结果
     * @remarks IDL: `interface ClosestConvexResultCallback`
     * @remarks C++: `class ClosestConvexResultCallback` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:374)
     */
    class ClosestConvexResultCallback extends ConvexResultCallback {
        constructor(convexFromWorld: btVector3, convexToWorld: btVector3);
        get_m_hitCollisionObject(): btCollisionObject;
        set_m_hitCollisionObject(m_hitCollisionObject: btCollisionObject): void;
        /** @remarks IDL: `attribute btCollisionObject m_hitCollisionObject;`
         * @remarks C++: `const btCollisionObject * m_hitCollisionObject;` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:388)
         */
        m_hitCollisionObject: btCollisionObject;
        get_m_convexFromWorld(): btVector3;
        set_m_convexFromWorld(m_convexFromWorld: btVector3): void;
        /** 用于根据 hitFraction 计算 hitPointWorld
         * @remarks IDL: `attribute btVector3 m_convexFromWorld;`
         * @remarks C++: `btVector3 m_convexFromWorld;` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:383)
         */
        m_convexFromWorld: btVector3;
        get_m_convexToWorld(): btVector3;
        set_m_convexToWorld(m_convexToWorld: btVector3): void;
        /** @remarks IDL: `attribute btVector3 m_convexToWorld;`
         * @remarks C++: `btVector3 m_convexToWorld;` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:384)
         */
        m_convexToWorld: btVector3;
        get_m_hitNormalWorld(): btVector3;
        set_m_hitNormalWorld(m_hitNormalWorld: btVector3): void;
        /** @remarks IDL: `attribute btVector3 m_hitNormalWorld;`
         * @remarks C++: `btVector3 m_hitNormalWorld;` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:386)
         */
        m_hitNormalWorld: btVector3;
        get_m_hitPointWorld(): btVector3;
        set_m_hitPointWorld(m_hitPointWorld: btVector3): void;
        /** @remarks IDL: `attribute btVector3 m_hitPointWorld;`
         * @remarks C++: `btVector3 m_hitPointWorld;` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:387)
         */
        m_hitPointWorld: btVector3;
    }
    /** RayResultCallback 用于报告新的射线检测结果
     * @remarks IDL: `interface btLiftClosestNotMeConvexResultCallback`
     * @remarks C++: `class btLiftClosestNotMeConvexResultCallback` (ammo_ccd_callback.h:18)
     */
    class btLiftClosestNotMeConvexResultCallback extends ConvexResultCallback {
        constructor(me: btCollisionObject, convexFromWorld: btVector3, convexToWorld: btVector3, dispatcher: btDispatcher);
        get_m_hitCollisionObject(): btCollisionObject;
        set_m_hitCollisionObject(m_hitCollisionObject: btCollisionObject): void;
        /** @remarks IDL: `attribute btCollisionObject m_hitCollisionObject;`
         * @remarks C++: `const btCollisionObject * m_hitCollisionObject;` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:388)
         */
        m_hitCollisionObject: btCollisionObject;
        get_m_hitNormalWorld(): btVector3;
        set_m_hitNormalWorld(m_hitNormalWorld: btVector3): void;
        /** @remarks IDL: `attribute btVector3 m_hitNormalWorld;`
         * @remarks C++: `btVector3 m_hitNormalWorld;` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:386)
         */
        m_hitNormalWorld: btVector3;
        get_m_hitPointWorld(): btVector3;
        set_m_hitPointWorld(m_hitPointWorld: btVector3): void;
        /** @remarks IDL: `attribute btVector3 m_hitPointWorld;`
         * @remarks C++: `btVector3 m_hitPointWorld;` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:387)
         */
        m_hitPointWorld: btVector3;
        get_m_allowedPenetration(): number;
        set_m_allowedPenetration(m_allowedPenetration: number): void;
        /** @remarks IDL: `attribute float m_allowedPenetration;`
         * @remarks C++: `btScalar m_allowedPenetration;` (ammo_ccd_callback.h:67)
         */
        m_allowedPenetration: number;
    }
    /** btCollisionShape 类为可在多个 btCollisionObject 之间共享的碰撞形状提供接口。
     * @remarks IDL: `interface btCollisionShape`
     * @remarks C++: `class btCollisionShape` (bullet/src/BulletCollision/CollisionShapes/btCollisionShape.h:27)
     */
    class btCollisionShape {
        /** @remarks IDL: `void setLocalScaling([Const, Ref] btVector3 scaling);`
         * @remarks C++: `void setLocalScaling(const btVector3 &);` (bullet/src/BulletCollision/CollisionShapes/btCollisionShape.h:101)
         */
        setLocalScaling(scaling: btVector3): void;
        /** @remarks IDL: `btVector3 getLocalScaling();`
         * @remarks C++: `const btVector3 & getLocalScaling() const;` (bullet/src/BulletCollision/CollisionShapes/btCollisionShape.h:102)
         */
        getLocalScaling(): btVector3;
        /** @remarks IDL: `void calculateLocalInertia(float mass, [Ref] btVector3 inertia);`
         * @remarks C++: `void calculateLocalInertia(btScalar, btVector3 &) const;` (bullet/src/BulletCollision/CollisionShapes/btCollisionShape.h:103)
         */
        calculateLocalInertia(mass: number, inertia: btVector3): void;
        /** @remarks IDL: `void setMargin(float margin);`
         * @remarks C++: `void setMargin(btScalar);` (bullet/src/BulletCollision/CollisionShapes/btCollisionShape.h:119)
         */
        setMargin(margin: number): void;
        /** @remarks IDL: `float getMargin();`
         * @remarks C++: `btScalar getMargin() const;` (bullet/src/BulletCollision/CollisionShapes/btCollisionShape.h:120)
         */
        getMargin(): number;
        /** getAngularMotionDisc 返回保守推进处理带旋转的撞击时间所需的最大半径。
         * @remarks IDL: `float getAngularMotionDisc();`
         * @remarks C++: `btScalar getAngularMotionDisc() const;` (bullet/src/BulletCollision/CollisionShapes/btCollisionShape.h:51)
         */
        getAngularMotionDisc(): number;
        /** @remarks IDL: `boolean isConvex();`
         * @remarks C++: `bool isConvex() const;` (bullet/src/BulletCollision/CollisionShapes/btCollisionShape.h:72)
         */
        isConvex(): boolean;
        /** @remarks IDL: `boolean isConcave();`
         * @remarks C++: `bool isConcave() const;` (bullet/src/BulletCollision/CollisionShapes/btCollisionShape.h:80)
         */
        isConcave(): boolean;
        /** @remarks IDL: `boolean isCompound();`
         * @remarks C++: `bool isCompound() const;` (bullet/src/BulletCollision/CollisionShapes/btCollisionShape.h:84)
         */
        isCompound(): boolean;
        /** isInfinite 用于捕获仿真错误（aabb 检查）
         * @remarks IDL: `boolean isInfinite();`
         * @remarks C++: `bool isInfinite() const;` (bullet/src/BulletCollision/CollisionShapes/btCollisionShape.h:95)
         */
        isInfinite(): boolean;
        /** @remarks IDL: `long getShapeType();`
         * @remarks C++: `int getShapeType() const;` (bullet/src/BulletCollision/CollisionShapes/btCollisionShape.h:111)
         */
        getShapeType(): number;
        /** 调试支持
         * @remarks IDL: `DOMString getName();`
         * @remarks C++: `const char * getName() const;` (bullet/src/BulletCollision/CollisionShapes/btCollisionShape.h:107)
         */
        getName(): string;
        /** @remarks IDL: `boolean isPolyhedral();`
         * @remarks C++: `bool isPolyhedral() const;` (bullet/src/BulletCollision/CollisionShapes/btCollisionShape.h:62)
         */
        isPolyhedral(): boolean;
        /** @remarks IDL: `float getContactBreakingThreshold(float defaultContactThresholdFactor);`
         * @remarks C++: `btScalar getContactBreakingThreshold(btScalar) const;` (bullet/src/BulletCollision/CollisionShapes/btCollisionShape.h:53)
         */
        getContactBreakingThreshold(defaultContactThresholdFactor: number): number;
        /** getAabb 返回给定变换 t 的坐标系中的轴对齐包围盒。
         * @remarks IDL: `void getAabb([Const, Ref] btTransform t, [Ref] btVector3 aabbMin, [Ref] btVector3 aabbMax);`
         * @remarks C++: `void getAabb(const btTransform &, btVector3 &, btVector3 &) const;` (bullet/src/BulletCollision/CollisionShapes/btCollisionShape.h:46)
         */
        getAabb(t: btTransform, aabbMin: btVector3, aabbMax: btVector3): void;
    }
    /** btConvexShape 是抽象形状接口，由 btBoxShape、btConvexHullShape 等所有凸形状实现。
     * 它通过 localGetSupportingVertex 接口描述一般凸形状，供 btGjkPairDetector 等碰撞检测器使用。
     * @remarks IDL: `interface btConvexShape`
     * @remarks C++: `class btConvexShape` (bullet/src/BulletCollision/CollisionShapes/btConvexShape.h:31)
     */
    class btConvexShape extends btCollisionShape {
    }
    /** btConvexTriangleMeshShape 是三角网格的凸包，但性能不如 btConvexHullShape。
     * 此类的一个小优点是使用 btStridingMeshInterface，因此可以避免三角网格数据的重复。不过，大多数用户应改用性能好得多的 btConvexHullShape。
     * @remarks IDL: `interface btConvexTriangleMeshShape`
     * @remarks C++: `class btConvexTriangleMeshShape` (bullet/src/BulletCollision/CollisionShapes/btConvexTriangleMeshShape.h:25)
     */
    class btConvexTriangleMeshShape extends btConvexShape {
        constructor(meshInterface: btStridingMeshInterface, calcAabb?: boolean);
    }
    /** btBoxShape 是围绕原点的盒图元，其各边与轴对齐，长度由局部形状坐标中的半长指定。当作为 btCollisionObject 或 btRigidBody 的一部分使用时，它在世界空间中将是一个有向盒。
     * @remarks IDL: `interface btBoxShape`
     * @remarks C++: `class btBoxShape` (bullet/src/BulletCollision/CollisionShapes/btBoxShape.h:26)
     */
    class btBoxShape extends btCollisionShape {
        constructor(boxHalfExtents: btVector3);
        /** @remarks IDL: `void setMargin(float margin);`
         * @remarks C++: `void setMargin(btScalar);` (bullet/src/BulletCollision/CollisionShapes/btBoxShape.h:87)
         */
        setMargin(margin: number): void;
        /** @remarks IDL: `float getMargin();`
         * @remarks C++: `btScalar getMargin() const;` (bullet/src/BulletCollision/CollisionShapes/btConvexInternalShape.h:113)
         */
        getMargin(): number;
    }
    /** btCapsuleShape 表示围绕 Y 轴的胶囊，另有围绕 X 轴对齐的 btCapsuleShapeX 和围绕 Z 轴的 btCapsuleShapeZ。
     * 总高度为 height+2*radius，因此 height 只是胶囊两端“球体”中心之间的高度。
     * btCapsuleShape 是两个球体的凸包。btMultiSphereShape 是更通用的碰撞形状，可对多个球体取凸包，因此仅使用两个球体时也能表示胶囊。
     * @remarks IDL: `interface btCapsuleShape`
     * @remarks C++: `class btCapsuleShape` (bullet/src/BulletCollision/CollisionShapes/btCapsuleShape.h:26)
     */
    class btCapsuleShape extends btCollisionShape {
        constructor(radius: number, height: number);
        /** @remarks IDL: `void setMargin(float margin);`
         * @remarks C++: `void setMargin(btScalar);` (bullet/src/BulletCollision/CollisionShapes/btCapsuleShape.h:49)
         */
        setMargin(margin: number): void;
        /** @remarks IDL: `float getMargin();`
         * @remarks C++: `btScalar getMargin() const;` (bullet/src/BulletCollision/CollisionShapes/btConvexInternalShape.h:113)
         */
        getMargin(): number;
        /** @remarks IDL: `long getUpAxis();`
         * @remarks C++: `int getUpAxis() const;` (bullet/src/BulletCollision/CollisionShapes/btCapsuleShape.h:79)
         */
        getUpAxis(): number;
        /** @remarks IDL: `float getRadius();`
         * @remarks C++: `btScalar getRadius() const;` (bullet/src/BulletCollision/CollisionShapes/btCapsuleShape.h:84)
         */
        getRadius(): number;
        /** @remarks IDL: `float getHalfHeight();`
         * @remarks C++: `btScalar getHalfHeight() const;` (bullet/src/BulletCollision/CollisionShapes/btCapsuleShape.h:90)
         */
        getHalfHeight(): number;
    }
    /** btCapsuleShapeX 表示围绕 Z 轴的胶囊
     * 总高度为 height+2*radius，因此 height 只是胶囊两端“球体”中心之间的高度。
     * @remarks IDL: `interface btCapsuleShapeX`
     * @remarks C++: `class btCapsuleShapeX` (bullet/src/BulletCollision/CollisionShapes/btCapsuleShape.h:125)
     */
    class btCapsuleShapeX extends btCapsuleShape {
        constructor(radius: number, height: number);
        /** @remarks IDL: `void setMargin(float margin);`
         * @remarks C++: `void setMargin(btScalar);` (bullet/src/BulletCollision/CollisionShapes/btCapsuleShape.h:49)
         */
        setMargin(margin: number): void;
        /** @remarks IDL: `float getMargin();`
         * @remarks C++: `btScalar getMargin() const;` (bullet/src/BulletCollision/CollisionShapes/btConvexInternalShape.h:113)
         */
        getMargin(): number;
    }
    /** btCapsuleShapeZ 表示围绕 Z 轴的胶囊
     * 总高度为 height+2*radius，因此 height 只是胶囊两端“球体”中心之间的高度。
     * @remarks IDL: `interface btCapsuleShapeZ`
     * @remarks C++: `class btCapsuleShapeZ` (bullet/src/BulletCollision/CollisionShapes/btCapsuleShape.h:143)
     */
    class btCapsuleShapeZ extends btCapsuleShape {
        constructor(radius: number, height: number);
        /** @remarks IDL: `void setMargin(float margin);`
         * @remarks C++: `void setMargin(btScalar);` (bullet/src/BulletCollision/CollisionShapes/btCapsuleShape.h:49)
         */
        setMargin(margin: number): void;
        /** @remarks IDL: `float getMargin();`
         * @remarks C++: `btScalar getMargin() const;` (bullet/src/BulletCollision/CollisionShapes/btConvexInternalShape.h:113)
         */
        getMargin(): number;
    }
    /** btCylinderShape 类实现圆柱图元，以原点为中心，其中心轴与 Y 轴对齐。btCylinderShapeX 沿 X 轴对齐，btCylinderShapeZ 沿 Z 轴对齐。
     * @remarks IDL: `interface btCylinderShape`
     * @remarks C++: `class btCylinderShape` (bullet/src/BulletCollision/CollisionShapes/btCylinderShape.h:24)
     */
    class btCylinderShape extends btCollisionShape {
        constructor(halfExtents: btVector3);
        /** @remarks IDL: `void setMargin(float margin);`
         * @remarks C++: `void setMargin(btScalar);` (bullet/src/BulletCollision/CollisionShapes/btCylinderShape.h:59)
         */
        setMargin(margin: number): void;
        /** @remarks IDL: `float getMargin();`
         * @remarks C++: `btScalar getMargin() const;` (bullet/src/BulletCollision/CollisionShapes/btConvexInternalShape.h:113)
         */
        getMargin(): number;
    }
    /** btCylinderShape 类实现圆柱图元，以原点为中心，其中心轴与 Y 轴对齐。btCylinderShapeX 沿 X 轴对齐，btCylinderShapeZ 沿 Z 轴对齐。
     * @remarks IDL: `interface btCylinderShapeX`
     * @remarks C++: `class btCylinderShapeX` (bullet/src/BulletCollision/CollisionShapes/btCylinderShape.h:137)
     */
    class btCylinderShapeX extends btCylinderShape {
        constructor(halfExtents: btVector3);
        /** @remarks IDL: `void setMargin(float margin);`
         * @remarks C++: `void setMargin(btScalar);` (bullet/src/BulletCollision/CollisionShapes/btCylinderShape.h:59)
         */
        setMargin(margin: number): void;
        /** @remarks IDL: `float getMargin();`
         * @remarks C++: `btScalar getMargin() const;` (bullet/src/BulletCollision/CollisionShapes/btConvexInternalShape.h:113)
         */
        getMargin(): number;
    }
    /** btCylinderShape 类实现圆柱图元，以原点为中心，其中心轴与 Y 轴对齐。btCylinderShapeX 沿 X 轴对齐，btCylinderShapeZ 沿 Z 轴对齐。
     * @remarks IDL: `interface btCylinderShapeZ`
     * @remarks C++: `class btCylinderShapeZ` (bullet/src/BulletCollision/CollisionShapes/btCylinderShape.h:160)
     */
    class btCylinderShapeZ extends btCylinderShape {
        constructor(halfExtents: btVector3);
        /** @remarks IDL: `void setMargin(float margin);`
         * @remarks C++: `void setMargin(btScalar);` (bullet/src/BulletCollision/CollisionShapes/btCylinderShape.h:59)
         */
        setMargin(margin: number): void;
        /** @remarks IDL: `float getMargin();`
         * @remarks C++: `btScalar getMargin() const;` (bullet/src/BulletCollision/CollisionShapes/btConvexInternalShape.h:113)
         */
        getMargin(): number;
    }
    /** btSphereShape 实现隐式球体，以局部原点为中心并带有半径。
     * @remarks IDL: `interface btSphereShape`
     * @remarks C++: `class btSphereShape` (bullet/src/BulletCollision/CollisionShapes/btSphereShape.h:22)
     */
    class btSphereShape extends btCollisionShape {
        constructor(radius: number);
        /** @remarks IDL: `void setMargin(float margin);`
         * @remarks C++: `void setMargin(btScalar);` (bullet/src/BulletCollision/CollisionShapes/btSphereShape.h:58)
         */
        setMargin(margin: number): void;
        /** @remarks IDL: `float getMargin();`
         * @remarks C++: `btScalar getMargin() const;` (bullet/src/BulletCollision/CollisionShapes/btSphereShape.h:62)
         */
        getMargin(): number;
    }
    /** btMultiSphereShape 表示一组球体的凸包。可以创建特殊的胶囊或其他光滑体积。
     * 可以对球体进行动画以实现形变，但修改任何球体的位置/半径后需调用 'recalcLocalAabb'
     * @remarks IDL: `interface btMultiSphereShape`
     * @remarks C++: `class btMultiSphereShape` (bullet/src/BulletCollision/CollisionShapes/btMultiSphereShape.h:28)
     */
    class btMultiSphereShape extends btCollisionShape {
        constructor(positions: btVector3, radii: ReadonlyArray<number>, numPoints: number);
    }
    /** btConeShape 实现圆锥图元，以原点为中心并与 Y 轴对齐。btConeShapeX 沿 X 轴对齐，btConeShapeZ 沿 Z 轴对齐。
     * @remarks IDL: `interface btConeShape`
     * @remarks C++: `class btConeShape` (bullet/src/BulletCollision/CollisionShapes/btConeShape.h:23)
     */
    class btConeShape extends btCollisionShape {
        constructor(radius: number, height: number);
    }
    /** btConeShape 实现围绕 X 轴的圆锥形状
     * @remarks IDL: `interface btConeShapeX`
     * @remarks C++: `class btConeShapeX` (bullet/src/BulletCollision/CollisionShapes/btConeShape.h:104)
     */
    class btConeShapeX extends btConeShape {
        constructor(radius: number, height: number);
    }
    /** btConeShapeZ 实现围绕 Z 轴的圆锥形状
     * @remarks IDL: `interface btConeShapeZ`
     * @remarks C++: `class btConeShapeZ` (bullet/src/BulletCollision/CollisionShapes/btConeShape.h:124)
     */
    class btConeShapeZ extends btConeShape {
        constructor(radius: number, height: number);
    }
    class btIntArray {
        size(): number;
        at(n: number): number;
    }
    /** @remarks IDL: `interface btFace`
     * @remarks C++: `class btFace` (bullet/src/BulletCollision/CollisionShapes/btConvexPolyhedron.h:29)
     */
    class btFace {
        get_m_indices(): btIntArray;
        set_m_indices(m_indices: btIntArray): void;
        /** @remarks IDL: `attribute btIntArray m_indices;`
         * @remarks C++: `btAlignedObjectArray<int> m_indices;` (bullet/src/BulletCollision/CollisionShapes/btConvexPolyhedron.h:31)
         */
        m_indices: btIntArray;
        get_m_plane(): ReadonlyArray<number>;
        set_m_plane(m_plane: ReadonlyArray<number>): void;
        /** @remarks IDL: `attribute float[] m_plane;`
         * @remarks C++: `btScalar[4] m_plane;` (bullet/src/BulletCollision/CollisionShapes/btConvexPolyhedron.h:33)
         */
        m_plane: ReadonlyArray<number>;
    }
    class btVector3Array {
        size(): number;
        at(n: number): btVector3;
    }
    class btFaceArray {
        size(): number;
        at(n: number): btFace;
    }
    /** @remarks IDL: `interface btConvexPolyhedron`
     * @remarks C++: `class btConvexPolyhedron` (bullet/src/BulletCollision/CollisionShapes/btConvexPolyhedron.h:37)
     */
    class btConvexPolyhedron {
        get_m_vertices(): btVector3Array;
        set_m_vertices(m_vertices: btVector3Array): void;
        /** @remarks IDL: `attribute btVector3Array m_vertices;`
         * @remarks C++: `btAlignedObjectArray<btVector3> m_vertices;` (bullet/src/BulletCollision/CollisionShapes/btConvexPolyhedron.h:46)
         */
        m_vertices: btVector3Array;
        get_m_faces(): btFaceArray;
        set_m_faces(m_faces: btFaceArray): void;
        /** @remarks IDL: `attribute btFaceArray m_faces;`
         * @remarks C++: `btAlignedObjectArray<btFace> m_faces;` (bullet/src/BulletCollision/CollisionShapes/btConvexPolyhedron.h:47)
         */
        m_faces: btFaceArray;
    }
    /** btConvexHullShape 实现顶点数组的隐式凸包。
     * Bullet 基于 GJK 和 EPA，使用 localGetSupportingVertex 为凸形状提供通用且快速的碰撞检测器。
     * @remarks IDL: `interface btConvexHullShape`
     * @remarks C++: `class btConvexHullShape` (bullet/src/BulletCollision/CollisionShapes/btConvexHullShape.h:26)
     */
    class btConvexHullShape extends btCollisionShape {
        constructor(points?: ReadonlyArray<number>, numPoints?: number);
        /** @remarks IDL: `void addPoint([Const, Ref] btVector3 point, optional boolean recalculateLocalAABB);`
         * @remarks C++: `void addPoint(const btVector3 &, bool);` (bullet/src/BulletCollision/CollisionShapes/btConvexHullShape.h:39)
         */
        addPoint(point: btVector3, recalculateLocalAABB?: boolean): void;
        /** @remarks IDL: `void setMargin(float margin);`
         * @remarks C++: `void setMargin(btScalar);` (bullet/src/BulletCollision/CollisionShapes/btConvexInternalShape.h:109)
         */
        setMargin(margin: number): void;
        /** @remarks IDL: `float getMargin();`
         * @remarks C++: `btScalar getMargin() const;` (bullet/src/BulletCollision/CollisionShapes/btConvexInternalShape.h:113)
         */
        getMargin(): number;
        /** @remarks IDL: `long getNumVertices();`
         * @remarks C++: `int getNumVertices() const;` (bullet/src/BulletCollision/CollisionShapes/btConvexHullShape.h:83)
         */
        getNumVertices(): number;
        /** 可选方法，主要用于通过裁剪多面体特征（面/边）生成多个接触点
         * 实验性/开发中
         * @remarks IDL: `boolean initializePolyhedralFeatures(long shiftVerticesByMargin);`
         * @remarks C++: `bool initializePolyhedralFeatures(int);` (bullet/src/BulletCollision/CollisionShapes/btPolyhedralConvexShape.h:44)
         */
        initializePolyhedralFeatures(shiftVerticesByMargin: number): boolean;
        /** @remarks IDL: `void recalcLocalAabb();`
         * @remarks C++: `void recalcLocalAabb();` (bullet/src/BulletCollision/CollisionShapes/btPolyhedralConvexShape.h:112)
         */
        recalcLocalAabb(): void;
        /** @remarks IDL: `btConvexPolyhedron getConvexPolyhedron();`
         * @remarks C++: `const btConvexPolyhedron * getConvexPolyhedron() const;` (bullet/src/BulletCollision/CollisionShapes/btPolyhedralConvexShape.h:46)
         */
        getConvexPolyhedron(): btConvexPolyhedron;
        /** @remarks IDL: `void getVertex(long index, [Ref] btVector3 vtx);`
         * @remarks C++: `void getVertex(int, btVector3 &) const;` (bullet/src/BulletCollision/CollisionShapes/btConvexHullShape.h:86)
         */
        getVertex(index: number, vtx: btVector3): void;
        /** @remarks IDL: `void getEdge(long index, [Ref] btVector3 pa, [Ref] btVector3 pb);`
         * @remarks C++: `void getEdge(int, btVector3 &, btVector3 &) const;` (bullet/src/BulletCollision/CollisionShapes/btConvexHullShape.h:85)
         */
        getEdge(index: number, pa: btVector3, pb: btVector3): void;
        /** @remarks IDL: `long getNumEdges();`
         * @remarks C++: `int getNumEdges() const;` (bullet/src/BulletCollision/CollisionShapes/btConvexHullShape.h:84)
         */
        getNumEdges(): number;
        /** @remarks IDL: `long getNumPlanes();`
         * @remarks C++: `int getNumPlanes() const;` (bullet/src/BulletCollision/CollisionShapes/btConvexHullShape.h:87)
         */
        getNumPlanes(): number;
        /** @remarks IDL: `long getNumPoints();`
         * @remarks C++: `int getNumPoints() const;` (bullet/src/BulletCollision/CollisionShapes/btConvexHullShape.h:66)
         */
        getNumPoints(): number;
        /** @remarks IDL: `btVector3 getScaledPoint(long index);`
         * @remarks C++: `btVector3 getScaledPoint(int) const;` (bullet/src/BulletCollision/CollisionShapes/btConvexHullShape.h:61)
         */
        getScaledPoint(index: number): btVector3;
        /** @remarks IDL: `boolean isInside([Const, Ref] btVector3 pt, float tolerance);`
         * @remarks C++: `bool isInside(const btVector3 &, btScalar) const;` (bullet/src/BulletCollision/CollisionShapes/btPolyhedralConvexShape.h:67)
         */
        isInside(pt: btVector3, tolerance: number): boolean;
    }
    /** btShapeHull 类接收 btConvexShape，使用 btConvexHull 构建简化凸包，并提供三角形索引和顶点。
     * 它可用于简化复杂凸体，以及可视化非多面体凸物体。
     * 它使用 42 个方向的支持顶点来近似凸包。
     * @remarks IDL: `interface btShapeHull`
     * @remarks C++: `class btShapeHull` (bullet/src/BulletCollision/CollisionShapes/btShapeHull.h:28)
     */
    class btShapeHull {
        constructor(shape: btConvexShape);
        /** @remarks IDL: `boolean buildHull(float margin);`
         * @remarks C++: `bool buildHull(btScalar);` (bullet/src/BulletCollision/CollisionShapes/btShapeHull.h:45)
         */
        buildHull(margin: number): boolean;
        /** @remarks IDL: `long numVertices();`
         * @remarks C++: `int numVertices() const;` (bullet/src/BulletCollision/CollisionShapes/btShapeHull.h:48)
         */
        numVertices(): number;
        /** @remarks IDL: `btVector3 getVertexPointer();`
         * @remarks C++: `const btVector3 * getVertexPointer() const;` (bullet/src/BulletCollision/CollisionShapes/btShapeHull.h:51)
         */
        getVertexPointer(): btVector3;
    }
    /** btCompoundShape 允许存储多个其他 btCollisionShape
     * 这允许移动凹形碰撞物体。比静态凹形 btBvhTriangleMeshShape 更通用。
     * 它有一个（可选的）动态 aabb 树，用于加速早期剔除测试。
     * @todo: 此 aabb 树也可用于加速 btCompoundShape 上的射线检测，参见 http://code.google.com/p/bullet/issues/detail?id=25
     * 目前仅在禁用 aabb 树时才支持移除子形状（在 btCompoundShape 构造函数中传入 'false'）
     * @remarks IDL: `interface btCompoundShape`
     * @remarks C++: `class btCompoundShape` (bullet/src/BulletCollision/CollisionShapes/btCompoundShape.h:54)
     */
    class btCompoundShape extends btCollisionShape {
        constructor(enableDynamicAabbTree?: boolean);
        /** @remarks IDL: `void addChildShape([Const, Ref] btTransform localTransform, btCollisionShape shape);`
         * @remarks C++: `void addChildShape(const btTransform &, btCollisionShape *);` (bullet/src/BulletCollision/CollisionShapes/btCompoundShape.h:77)
         */
        addChildShape(localTransform: btTransform, shape: btCollisionShape): void;
        /** 移除所有包含指定形状的子形状
         * @remarks IDL: `void removeChildShape(btCollisionShape shape);`
         * @remarks C++: `void removeChildShape(btCollisionShape *);` (bullet/src/BulletCollision/CollisionShapes/btCompoundShape.h:80)
         */
        removeChildShape(shape: btCollisionShape): void;
        /** @remarks IDL: `void removeChildShapeByIndex(long childShapeindex);`
         * @remarks C++: `void removeChildShapeByIndex(int);` (bullet/src/BulletCollision/CollisionShapes/btCompoundShape.h:82)
         */
        removeChildShapeByIndex(childShapeindex: number): void;
        /** @remarks IDL: `long getNumChildShapes();`
         * @remarks C++: `int getNumChildShapes() const;` (bullet/src/BulletCollision/CollisionShapes/btCompoundShape.h:85)
         */
        getNumChildShapes(): number;
        /** @remarks IDL: `btCollisionShape getChildShape(long index);`
         * @remarks C++: `btCollisionShape * getChildShape(int);` (bullet/src/BulletCollision/CollisionShapes/btCompoundShape.h:90)
         */
        getChildShape(index: number): btCollisionShape;
        /** 为子对象设置新变换，并更新内部数据结构（局部 aabb 和动态树）
         * @remarks IDL: `void updateChildTransform(long childIndex, [Const, Ref] btTransform newChildTransform, optional boolean shouldRecalculateLocalAabb);`
         * @remarks C++: `void updateChildTransform(int, const btTransform &, bool);` (bullet/src/BulletCollision/CollisionShapes/btCompoundShape.h:109)
         */
        updateChildTransform(childIndex: number, newChildTransform: btTransform, shouldRecalculateLocalAabb?: boolean): void;
        /** @remarks IDL: `btTransform getChildTransform(long index);`
         * @remarks C++: `btTransform & getChildTransform(int);` (bullet/src/BulletCollision/CollisionShapes/btCompoundShape.h:99)
         */
        getChildTransform(index: number): btTransform;
        /** 重新计算局部 Aabb。在 removeChildShapes 结束时调用。
         * 如果修改了子对象或其变换，请自行调用此方法。
         * @remarks IDL: `void recalculateLocalAabb();`
         * @remarks C++: `void recalculateLocalAabb();` (bullet/src/BulletCollision/CollisionShapes/btCompoundShape.h:122)
         */
        recalculateLocalAabb(): void;
        /** @remarks IDL: `long getUpdateRevision();`
         * @remarks C++: `int getUpdateRevision() const;` (bullet/src/BulletCollision/CollisionShapes/btCompoundShape.h:165)
         */
        getUpdateRevision(): number;
        /** @remarks IDL: `void setMargin(float margin);`
         * @remarks C++: `void setMargin(btScalar);` (bullet/src/BulletCollision/CollisionShapes/btCompoundShape.h:133)
         */
        setMargin(margin: number): void;
        /** @remarks IDL: `float getMargin();`
         * @remarks C++: `btScalar getMargin() const;` (bullet/src/BulletCollision/CollisionShapes/btCompoundShape.h:137)
         */
        getMargin(): number;
    }
    /** btStridingMeshInterface 是高性能通用访问三角网格的接口类，与 btBvhTriangleMeshShape 及其他一些碰撞形状配合使用。
     * 使用 3*sizeof(integer) 的索引步长时可使用三角形数组，使用 1*sizeof(integer) 的索引步长时可处理三角形带。
     * 它允许共享图形网格和碰撞网格。它还提供对 GPU 内存中图形网格的锁定/解锁功能。
     * @remarks IDL: `interface btStridingMeshInterface`
     * @remarks C++: `class btStridingMeshInterface` (bullet/src/BulletCollision/CollisionShapes/btStridingMeshInterface.h:30)
     */
    class btStridingMeshInterface {
        /** @remarks IDL: `void setScaling([Const, Ref] btVector3 scaling);`
         * @remarks C++: `void setScaling(const btVector3 &);` (bullet/src/BulletCollision/CollisionShapes/btStridingMeshInterface.h:91)
         */
        setScaling(scaling: btVector3): void;
    }
    class btIndexedMesh {
        get_m_numTriangles(): number;
        set_m_numTriangles(m_numTriangles: number): void;
        m_numTriangles: number;
    }
    class btIndexedMeshArray {
        size(): number;
        at(n: number): btIndexedMesh;
    }
    /** btTriangleMesh 类是从 btTriangleIndexVertexArray 派生的便利类，为凹形三角网格提供存储。可用作 btBvhTriangleMeshShape 的数据。
     * 它允许 32 位或 16 位索引，以及 4 分量（x-y-z-w）或 3 分量（x-y-z）顶点。
     * 如果希望在图形网格和碰撞网格（btBvhTriangleMeshShape）之间共享三角形/索引数据，可以直接使用 btTriangleIndexVertexArray，或从 btStridingMeshInterface 派生自己的类。
     * 在 btBvhTriangleMeshShape 中使用 btTriangleMesh 和 btTriangleIndexVertexArray 的性能相同。
     * @remarks IDL: `interface btTriangleMesh`
     * @remarks C++: `class btTriangleMesh` (bullet/src/BulletCollision/CollisionShapes/btTriangleMesh.h:27)
     */
    class btTriangleMesh extends btStridingMeshInterface {
        constructor(use32bitIndices?: boolean, use4componentVertices?: boolean);
        /** 默认情况下 addTriangle 不会搜索重复顶点，因为在大三角网格上搜索非常慢。
         * 通常最好直接使用 btTriangleIndexVertexArray。
         * @remarks IDL: `void addTriangle([Const, Ref] btVector3 vertex0, [Const, Ref] btVector3 vertex1, [Const, Ref] btVector3 vertex2, optional boolean removeDuplicateVertices);`
         * @remarks C++: `void addTriangle(const btVector3 &, const btVector3 &, const btVector3 &, bool);` (bullet/src/BulletCollision/CollisionShapes/btTriangleMesh.h:54)
         */
        addTriangle(vertex0: btVector3, vertex1: btVector3, vertex2: btVector3, removeDuplicateVertices?: boolean): void;
        /** findOrAddVertex 是内部方法，请改用 addTriangle
         * @remarks IDL: `long findOrAddVertex([Const, Ref] btVector3 vertex, boolean removeDuplicateVertices);`
         * @remarks C++: `int findOrAddVertex(const btVector3 &, bool);` (bullet/src/BulletCollision/CollisionShapes/btTriangleMesh.h:62)
         */
        findOrAddVertex(vertex: btVector3, removeDuplicateVertices: boolean): number;
        /** addIndex 是内部方法，请改用 addTriangle
         * @remarks IDL: `void addIndex(long index);`
         * @remarks C++: `void addIndex(int);` (bullet/src/BulletCollision/CollisionShapes/btTriangleMesh.h:64)
         */
        addIndex(index: number): void;
        /** @remarks IDL: `btIndexedMeshArray getIndexedMeshArray();`
         * @remarks C++: `IndexedMeshArray & getIndexedMeshArray();` (bullet/src/BulletCollision/CollisionShapes/btTriangleIndexVertexArray.h:113)
         */
        getIndexedMeshArray(): btIndexedMeshArray;
    }
    type PHY_ScalarType = "PHY_FLOAT" | "PHY_DOUBLE" | "PHY_INTEGER" | "PHY_SHORT" | "PHY_FIXEDPOINT88" | "PHY_UCHAR";
    /** btConcaveShape 类为非移动（静态）凹形状提供接口。
     * 它由 btStaticPlaneShape、btBvhTriangleMeshShape 和 btHeightfieldTerrainShape 实现。
     * @remarks IDL: `interface btConcaveShape`
     * @remarks C++: `class btConcaveShape` (bullet/src/BulletCollision/CollisionShapes/btConcaveShape.h:36)
     */
    class btConcaveShape extends btCollisionShape {
    }
    /** btEmptyShape 是没有实际碰撞检测形状的碰撞形状，因此大多数用户应忽略此类。
     * 运行时可以替换为其他形状，但应重新计算惯性张量。
     * @remarks IDL: `interface btEmptyShape`
     * @remarks C++: `class btEmptyShape` (bullet/src/BulletCollision/CollisionShapes/btEmptyShape.h:31)
     */
    class btEmptyShape extends btConcaveShape {
        constructor();
    }
    /** btStaticPlaneShape 模拟无限的非移动（静态）碰撞平面。
     * @remarks IDL: `interface btStaticPlaneShape`
     * @remarks C++: `class btStaticPlaneShape` (bullet/src/BulletCollision/CollisionShapes/btStaticPlaneShape.h:23)
     */
    class btStaticPlaneShape extends btConcaveShape {
        constructor(planeNormal: btVector3, planeConstant: number);
    }
    /** btTriangleMeshShape 是内部凹形三角网格接口。不要直接使用此类，请改用 btBvhTriangleMeshShape。
     * @remarks IDL: `interface btTriangleMeshShape`
     * @remarks C++: `class btTriangleMeshShape` (bullet/src/BulletCollision/CollisionShapes/btTriangleMeshShape.h:24)
     */
    class btTriangleMeshShape extends btConcaveShape {
    }
    /** btBvhTriangleMeshShape 是静态三角网格形状，只能用于固定/不移动的物体。
     * 如果需要移动凹形三角网格，建议执行凸分解
     * 使用 HACD，参见 Bullet/Demos/ConvexDecompositionDemo。
     * 或者，可以使用 btGimpactMeshShape 来处理移动的凹形三角网格。
     * btBvhTriangleMeshShape 具有多项优化，例如包围体层次结构和
     * 对 PlayStation 3 Cell SPU 友好的缓存遍历。
     * 建议启用 useQuantizedAabbCompression 以获得更好的内存使用。
     * 它以三角网格作为输入，例如 btTriangleMesh 或 btTriangleIndexVertexArray。btBvhTriangleMeshShape 类允许通过 refit 或 partialRefit 方法对三角网格进行形变。
     * 除了构建包围体层次加速结构外，也可以将结构序列化（保存）到磁盘，之后再反序列化（加载）。
     * 示例参见 Demos\ConcaveDemo\ConcavePhysicsDemo.cpp。
     * @remarks IDL: `interface btBvhTriangleMeshShape`
     * @remarks C++: `class btBvhTriangleMeshShape` (bullet/src/BulletCollision/CollisionShapes/btBvhTriangleMeshShape.h:34)
     */
    class btBvhTriangleMeshShape extends btTriangleMeshShape {
        constructor(meshInterface: btStridingMeshInterface, useQuantizedAabbCompression: boolean, buildBvh?: boolean);
        /** @remarks IDL: `boolean getOwnsBvh();`
         * @remarks C++: `bool getOwnsBvh() const;` (bullet/src/BulletCollision/CollisionShapes/btBvhTriangleMeshShape.h:56)
         */
        getOwnsBvh(): boolean;
        /** @remarks IDL: `boolean usesQuantizedAabbCompression();`
         * @remarks C++: `bool usesQuantizedAabbCompression() const;` (bullet/src/BulletCollision/CollisionShapes/btBvhTriangleMeshShape.h:88)
         */
        usesQuantizedAabbCompression(): boolean;
        /** @remarks IDL: `void buildOptimizedBvh();`
         * @remarks C++: `void buildOptimizedBvh();` (bullet/src/BulletCollision/CollisionShapes/btBvhTriangleMeshShape.h:86)
         */
        buildOptimizedBvh(): void;
        /** @remarks IDL: `void refitTree([Const, Ref] btVector3 aabbMin, [Const, Ref] btVector3 aabbMax);`
         * @remarks C++: `void refitTree(const btVector3 &, const btVector3 &);` (bullet/src/BulletCollision/CollisionShapes/btBvhTriangleMeshShape.h:68)
         */
        refitTree(aabbMin: btVector3, aabbMax: btVector3): void;
        /** 用于快速增量重新拟合树的部分。注意：树的整个 AABB 会变得更保守，永远不会缩小
         * @remarks IDL: `void partialRefitTree([Const, Ref] btVector3 aabbMin, [Const, Ref] btVector3 aabbMax);`
         * @remarks C++: `void partialRefitTree(const btVector3 &, const btVector3 &);` (bullet/src/BulletCollision/CollisionShapes/btBvhTriangleMeshShape.h:71)
         */
        partialRefitTree(aabbMin: btVector3, aabbMax: btVector3): void;
    }
    /** btScaledBvhTriangleMeshShape 允许实例化现有 btBvhTriangleMeshShape 的缩放版本。
     * 注意，每个 btBvhTriangleMeshShape 仍可拥有自己的局部缩放，独立于此 btScaledBvhTriangleMeshShape 的 'localScaling'
     * @remarks IDL: `interface btScaledBvhTriangleMeshShape`
     * @remarks C++: `class btScaledBvhTriangleMeshShape` (bullet/src/BulletCollision/CollisionShapes/btScaledBvhTriangleMeshShape.h:24)
     */
    class btScaledBvhTriangleMeshShape extends btConcaveShape {
        constructor(childShape: btBvhTriangleMeshShape, localScaling: btVector3);
        /** @remarks IDL: `btBvhTriangleMeshShape getChildShape();`
         * @remarks C++: `btBvhTriangleMeshShape * getChildShape();` (bullet/src/BulletCollision/CollisionShapes/btScaledBvhTriangleMeshShape.h:49)
         */
        getChildShape(): btBvhTriangleMeshShape;
    }
    /** btConcaveShape 类为非移动（静态）凹形状提供接口。
     * 它由 btStaticPlaneShape、btBvhTriangleMeshShape 和 btHeightfieldTerrainShape 实现。
     * @remarks IDL: `interface btHeightfieldTerrainShape`
     * @remarks C++: `class btHeightfieldTerrainShape` (bullet/src/BulletCollision/CollisionShapes/btHeightfieldTerrainShape.h:71)
     */
    class btHeightfieldTerrainShape extends btConcaveShape {
        constructor(heightStickWidth: number, heightStickLength: number, heightfieldData: unknown, heightScale: number, minHeight: number, maxHeight: number, upAxis: number, hdt: PHY_ScalarType, flipQuadEdges: boolean);
        /** @remarks IDL: `void setMargin(float margin);`
         * @remarks C++: `void setMargin(btScalar);` (bullet/src/BulletCollision/CollisionShapes/btConcaveShape.h:53)
         */
        setMargin(margin: number): void;
        /** @remarks IDL: `float getMargin();`
         * @remarks C++: `btScalar getMargin() const;` (bullet/src/BulletCollision/CollisionShapes/btConcaveShape.h:50)
         */
        getMargin(): number;
    }
    /** ! 轴对齐盒
     * @remarks IDL: `interface btAABB`
     * @remarks C++: `class btAABB` (bullet/src/BulletCollision/Gimpact/btBoxCollision.h:229)
     */
    class btAABB {
        constructor(V1: btVector3, V2: btVector3, V3: btVector3, margin: number);
        /** @remarks IDL: `void invalidate();`
         * @remarks C++: `void invalidate();` (bullet/src/BulletCollision/Gimpact/btBoxCollision.h:289)
         */
        invalidate(): void;
        /** @remarks IDL: `void increment_margin(float margin);`
         * @remarks C++: `void increment_margin(btScalar);` (bullet/src/BulletCollision/Gimpact/btBoxCollision.h:299)
         */
        increment_margin(margin: number): void;
        /** @remarks IDL: `void copy_with_margin([ Const, Ref ] btAABB other, float margin);`
         * @remarks C++: `void copy_with_margin(const btAABB &, btScalar);` (bullet/src/BulletCollision/Gimpact/btBoxCollision.h:309)
         */
        copy_with_margin(other: btAABB, margin: number): void;
    }
    class btPrimitiveTriangle {
        constructor();
    }
    /** ! 用于 Bullet 三角形形状碰撞的辅助类
     *
     * 此类实现了比先前 btTriangleShape 类更好的 getAabb 方法
     * @remarks IDL: `interface btTriangleShapeEx`
     * @remarks C++: `class btTriangleShapeEx` (bullet/src/BulletCollision/Gimpact/btTriangleShapeEx.h:135)
     */
    class btTriangleShapeEx {
        constructor(p1: btVector3, p2: btVector3, p3: btVector3);
        /** getAabb 的默认实现是暴力计算，期望派生类实现快速的专用版本
         * @remarks IDL: `void getAabb([ Const, Ref ] btTransform t, [ Ref ] btVector3 aabbMin, [ Ref ] btVector3 aabbMax);`
         * @remarks C++: `void getAabb(const btTransform &, btVector3 &, btVector3 &) const;` (bullet/src/BulletCollision/CollisionShapes/btConvexInternalShape.h:88)
         */
        getAabb(t: btTransform, aabbMin: btVector3, aabbMax: btVector3): void;
        /** @remarks IDL: `void applyTransform([ Const, Ref ] btTransform t);`
         * @remarks C++: `void applyTransform(const btTransform &);` (bullet/src/BulletCollision/Gimpact/btTriangleShapeEx.h:162)
         */
        applyTransform(t: btTransform): void;
        /** @remarks IDL: `void buildTriPlane([ Ref ] btVector4 plane);`
         * @remarks C++: `void buildTriPlane(btVector4 &) const;` (bullet/src/BulletCollision/Gimpact/btTriangleShapeEx.h:169)
         */
        buildTriPlane(plane: btVector4): void;
    }
    /** ! 图元分类的原型基类
     *
     * 此类是图元集合的包装器。
     * 这向包围盒集合类提供相关信息，由它们负责空间分类。
     * 此类可管理复合形状和三角网格；若管理的是三角网格，层次包围盒类将利用图元与盒的重叠测试来获得最佳结果并减少逐盒比较。
     * @remarks IDL: `interface btPrimitiveManagerBase`
     * @remarks C++: `class btPrimitiveManagerBase` (bullet/src/BulletCollision/Gimpact/btGImpactBvh.h:230)
     */
    class btPrimitiveManagerBase {
        /** ! 判断此管理器是否仅由三角形组成，这种情况会被特殊优化
         * @remarks IDL: `boolean is_trimesh();`
         * @remarks C++: `bool is_trimesh() const;` (bullet/src/BulletCollision/Gimpact/btGImpactBvh.h:237)
         */
        is_trimesh(): boolean;
        /** @remarks IDL: `long get_primitive_count();`
         * @remarks C++: `int get_primitive_count() const;` (bullet/src/BulletCollision/Gimpact/btGImpactBvh.h:238)
         */
        get_primitive_count(): number;
        /** @remarks IDL: `void get_primitive_box(long prim_index , [Ref] btAABB primbox);`
         * @remarks C++: `void get_primitive_box(int, btAABB &) const;` (bullet/src/BulletCollision/Gimpact/btGImpactBvh.h:239)
         */
        get_primitive_box(prim_index: number, primbox: btAABB): void;
        /** ! 仅获取三角形的顶点和碰撞边距
         * @remarks IDL: `void get_primitive_triangle(long prim_index, [Ref] btPrimitiveTriangle triangle);`
         * @remarks C++: `void get_primitive_triangle(int, btPrimitiveTriangle &) const;` (bullet/src/BulletCollision/Gimpact/btGImpactBvh.h:241)
         */
        get_primitive_triangle(prim_index: number, triangle: btPrimitiveTriangle): void;
    }
    type eGIMPACT_SHAPE_TYPE = "CONST_GIMPACT_COMPOUND_SHAPE" | "CONST_GIMPACT_TRIMESH_SHAPE_PART" | "CONST_GIMPACT_TRIMESH_SHAPE";
    /** ! 用于四面体的辅助类
     * @remarks IDL: `interface btTetrahedronShapeEx`
     * @remarks C++: `class btTetrahedronShapeEx` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:56)
     */
    class btTetrahedronShapeEx {
        constructor();
        /** @remarks IDL: `void setVertices([ Const, Ref ] btVector3 v0, [ Const, Ref ] btVector3 v1, [ Const, Ref ] btVector3 v2, [ Const, Ref ] btVector3 v3);`
         * @remarks C++: `void setVertices(const btVector3 &, const btVector3 &, const btVector3 &, const btVector3 &);` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:65)
         */
        setVertices(v0: btVector3, v1: btVector3, v2: btVector3, v3: btVector3): void;
    }
    /** ! gimpact 形状的基类
     * @remarks IDL: `interface btGImpactShapeInterface`
     * @remarks C++: `class btGImpactShapeInterface` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:79)
     */
    class btGImpactShapeInterface extends btConcaveShape {
        /** ! 执行重新拟合操作
         *
         * 更新此形状的整个盒集合。
         * \pre 必须调用 postUpdate() 才能尝试计算盒集合，否则此函数
         * 将不做任何事。
         * \post 若 m_needs_update == true，则调用 calcLocalAABB();
         * @remarks IDL: `void updateBound();`
         * @remarks C++: `void updateBound();` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:123)
         */
        updateBound(): void;
        /** ! 通知此对象需要重新拟合盒集合
         * @remarks IDL: `void postUpdate();`
         * @remarks C++: `void postUpdate();` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:143)
         */
        postUpdate(): void;
        /** @remarks IDL: `long getShapeType();`
         * @remarks C++: `int getShapeType() const;` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:155)
         */
        getShapeType(): number;
        /** 调试支持
         * @remarks IDL: `DOMString getName();`
         * @remarks C++: `const char * getName() const;` (bullet/src/BulletCollision/CollisionShapes/btCollisionShape.h:107)
         */
        getName(): string;
        /** ! 用于判断得到的是哪种 GIMPACT 形状的基类方法
         * @remarks IDL: `eGIMPACT_SHAPE_TYPE getGImpactShapeType();`
         * @remarks C++: `eGIMPACT_SHAPE_TYPE getGImpactShapeType() const;` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:193)
         */
        getGImpactShapeType(): eGIMPACT_SHAPE_TYPE;
        /** ! 获取图元管理器
         * @remarks IDL: `btPrimitiveManagerBase getPrimitiveManager();`
         * @remarks C++: `const btPrimitiveManagerBase * getPrimitiveManager() const;` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:209)
         */
        getPrimitiveManager(): btPrimitiveManagerBase;
        /** ! 获取子对象数量
         * @remarks IDL: `long getNumChildShapes();`
         * @remarks C++: `int getNumChildShapes() const;` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:213)
         */
        getNumChildShapes(): number;
        /** ! 若为 true，则其子对象必须获取变换。
         * @remarks IDL: `boolean childrenHasTransform();`
         * @remarks C++: `bool childrenHasTransform() const;` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:216)
         */
        childrenHasTransform(): boolean;
        /** ! 判断此形状是否包含三角形
         * @remarks IDL: `boolean needsRetrieveTriangles();`
         * @remarks C++: `bool needsRetrieveTriangles() const;` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:219)
         */
        needsRetrieveTriangles(): boolean;
        /** ! 判断此形状是否包含四面体
         * @remarks IDL: `boolean needsRetrieveTetrahedrons();`
         * @remarks C++: `bool needsRetrieveTetrahedrons() const;` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:222)
         */
        needsRetrieveTetrahedrons(): boolean;
        /** @remarks IDL: `void getBulletTriangle(long prim_index, [Ref] btTriangleShapeEx triangle);`
         * @remarks C++: `void getBulletTriangle(int, btTriangleShapeEx &) const;` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:224)
         */
        getBulletTriangle(prim_index: number, triangle: btTriangleShapeEx): void;
        /** @remarks IDL: `void getBulletTetrahedron(long prim_index, [Ref] btTetrahedronShapeEx tetrahedron);`
         * @remarks C++: `void getBulletTetrahedron(int, btTetrahedronShapeEx &) const;` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:226)
         */
        getBulletTetrahedron(prim_index: number, tetrahedron: btTetrahedronShapeEx): void;
        /** ! 获取子对象
         * @remarks IDL: `btCollisionShape getChildShape(long index);`
         * @remarks C++: `btCollisionShape * getChildShape(int);` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:259)
         */
        getChildShape(index: number): btCollisionShape;
        /** ! 获取子对象的变换
         * @remarks IDL: `btTransform getChildTransform(long index);`
         * @remarks C++: `btTransform getChildTransform(int) const;` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:266)
         */
        getChildTransform(index: number): btTransform;
        /** ! 设置子对象的变换
         *
         * \post 必须调用 updateBound() 来更新盒集合。
         * @remarks IDL: `void setChildTransform(long index, [Const, Ref] btTransform transform);`
         * @remarks C++: `void setChildTransform(int, const btTransform &);` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:272)
         */
        setChildTransform(index: number, transform: btTransform): void;
    }
    /** ! 复合图元管理器
     * @remarks IDL: `interface CompoundPrimitiveManager`
     * @remarks C++: `class CompoundPrimitiveManager` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:314)
     */
    class CompoundPrimitiveManager extends btPrimitiveManagerBase {
        get_m_compoundShape(): btGImpactCompoundShape;
        set_m_compoundShape(m_compoundShape: btGImpactCompoundShape): void;
        /** @remarks IDL: `attribute btGImpactCompoundShape m_compoundShape;`
         * @remarks C++: `btGImpactCompoundShape * m_compoundShape;` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:318)
         */
        m_compoundShape: btGImpactCompoundShape;
        /** @remarks IDL: `long get_primitive_count();`
         * @remarks C++: `int get_primitive_count() const;` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:342)
         */
        get_primitive_count(): number;
        /** @remarks IDL: `void get_primitive_box(long prim_index, [Ref] btAABB primbox);`
         * @remarks C++: `void get_primitive_box(int, btAABB &) const;` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:347)
         */
        get_primitive_box(prim_index: number, primbox: btAABB): void;
        /** ! 仅获取三角形的顶点和碰撞边距
         * @remarks IDL: `void get_primitive_triangle(long prim_index, [Ref] btPrimitiveTriangle triangle);`
         * @remarks C++: `void get_primitive_triangle(int, btPrimitiveTriangle &) const;` (bullet/src/BulletCollision/Gimpact/btGImpactBvh.h:241)
         */
        get_primitive_triangle(prim_index: number, triangle: btPrimitiveTriangle): void;
    }
    /** ! btGImpactCompoundShape 可以同时处理多个 btCollisionShape 对象
     *
     * 此类只能管理凸子形状
     * @remarks IDL: `interface btGImpactCompoundShape`
     * @remarks C++: `class btGImpactCompoundShape` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:310)
     */
    class btGImpactCompoundShape extends btGImpactShapeInterface {
        constructor(children_has_transform?: boolean);
        /** ! 若为 true，则其子对象必须获取变换。
         * @remarks IDL: `boolean childrenHasTransform();`
         * @remarks C++: `bool childrenHasTransform() const;` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:393)
         */
        childrenHasTransform(): boolean;
        /** ! 获取图元管理器
         * @remarks IDL: `btPrimitiveManagerBase getPrimitiveManager();`
         * @remarks C++: `const btPrimitiveManagerBase * getPrimitiveManager() const;` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:401)
         */
        getPrimitiveManager(): btPrimitiveManagerBase;
        /** ! 获取复合图元管理器
         * @remarks IDL: `CompoundPrimitiveManager getCompoundPrimitiveManager();`
         * @remarks C++: `CompoundPrimitiveManager * getCompoundPrimitiveManager();` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:407)
         */
        getCompoundPrimitiveManager(): CompoundPrimitiveManager;
        /** ! 获取子对象数量
         * @remarks IDL: `long getNumChildShapes();`
         * @remarks C++: `int getNumChildShapes() const;` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:413)
         */
        getNumChildShapes(): number;
        /** ! 使用此方法添加子对象。仅允许凸形状。
         * @remarks IDL: `void addChildShape([ Const, Ref ] btTransform localTransform, btCollisionShape shape);`
         * @remarks C++: `void addChildShape(const btTransform &, btCollisionShape *);` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:420)
         */
        addChildShape(localTransform: btTransform, shape: btCollisionShape): void;
        /** ! 获取子对象
         * @remarks IDL: `btCollisionShape getChildShape(long index);`
         * @remarks C++: `btCollisionShape * getChildShape(int);` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:435)
         */
        getChildShape(index: number): btCollisionShape;
        /** ! 从子对象获取包围盒
         * @remarks IDL: `void getChildAabb(long child_index, [ Const, Ref ] btTransform t, [Ref] btVector3 aabbMin, [Ref] btVector3 aabbMax);`
         * @remarks C++: `void getChildAabb(int, const btTransform &, btVector3 &, btVector3 &) const;` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:449)
         */
        getChildAabb(child_index: number, t: btTransform, aabbMin: btVector3, aabbMax: btVector3): void;
        /** ! 获取子对象的变换
         * @remarks IDL: `btTransform	getChildTransform(long index);`
         * @remarks C++: `btTransform getChildTransform(int) const;` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:464)
         */
        getChildTransform(index: number): btTransform;
        /** ! 设置子对象的变换
         *
         * \post 必须调用 updateBound() 来更新盒集合。
         * @remarks IDL: `void setChildTransform(long index, [ Const, Ref ] btTransform transform);`
         * @remarks C++: `void setChildTransform(int, const btTransform &);` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:474)
         */
        setChildTransform(index: number, transform: btTransform): void;
        /** ! 计算此形状的精确惯性张量
         * @remarks IDL: `void calculateLocalInertia(float mass, [Ref] btVector3 inertia);`
         * @remarks C++: `void calculateLocalInertia(btScalar, btVector3 &) const;` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:508)
         */
        calculateLocalInertia(mass: number, inertia: btVector3): void;
        /** 调试支持
         * @remarks IDL: `DOMString getName();`
         * @remarks C++: `const char * getName() const;` (bullet/src/BulletCollision/CollisionShapes/btCollisionShape.h:107)
         */
        getName(): string;
        /** ! 用于判断得到的是哪种 GIMPACT 形状的基类方法
         * @remarks IDL: `eGIMPACT_SHAPE_TYPE getGImpactShapeType();`
         * @remarks C++: `eGIMPACT_SHAPE_TYPE getGImpactShapeType() const;` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:193)
         */
        getGImpactShapeType(): eGIMPACT_SHAPE_TYPE;
    }
    /** ! 三角网格图元管理器
     *
     * 管理 btStridingMeshInterface 对象的信息，并控制锁定/解锁机制
     * @remarks IDL: `interface TrimeshPrimitiveManager`
     * @remarks C++: `class TrimeshPrimitiveManager` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:538)
     */
    class TrimeshPrimitiveManager extends btPrimitiveManagerBase {
        get_m_margin(): number;
        set_m_margin(m_margin: number): void;
        /** @remarks IDL: `attribute float m_margin;`
         * @remarks C++: `btScalar m_margin;` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:541)
         */
        m_margin: number;
        get_m_meshInterface(): btStridingMeshInterface;
        set_m_meshInterface(m_meshInterface: btStridingMeshInterface): void;
        /** @remarks IDL: `attribute btStridingMeshInterface m_meshInterface;`
         * @remarks C++: `btStridingMeshInterface * m_meshInterface;` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:542)
         */
        m_meshInterface: btStridingMeshInterface;
        get_m_part(): number;
        set_m_part(m_part: number): void;
        /** @remarks IDL: `attribute long m_part;`
         * @remarks C++: `int m_part;` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:544)
         */
        m_part: number;
        get_m_lock_count(): number;
        set_m_lock_count(m_lock_count: number): void;
        /** @remarks IDL: `attribute long m_lock_count;`
         * @remarks C++: `int m_lock_count;` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:545)
         */
        m_lock_count: number;
        get_numverts(): number;
        set_numverts(numverts: number): void;
        /** @remarks IDL: `attribute long numverts;`
         * @remarks C++: `int numverts;` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:547)
         */
        numverts: number;
        get_type(): PHY_ScalarType;
        set_type(type: PHY_ScalarType): void;
        /** @remarks IDL: `attribute PHY_ScalarType type;`
         * @remarks C++: `PHY_ScalarType type;` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:548)
         */
        type: PHY_ScalarType;
        get_stride(): number;
        set_stride(stride: number): void;
        /** @remarks IDL: `attribute long stride;`
         * @remarks C++: `int stride;` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:549)
         */
        stride: number;
        get_indexstride(): number;
        set_indexstride(indexstride: number): void;
        /** @remarks IDL: `attribute long indexstride;`
         * @remarks C++: `int indexstride;` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:551)
         */
        indexstride: number;
        get_numfaces(): number;
        set_numfaces(numfaces: number): void;
        /** @remarks IDL: `attribute long numfaces;`
         * @remarks C++: `int numfaces;` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:552)
         */
        numfaces: number;
        get_indicestype(): PHY_ScalarType;
        set_indicestype(indicestype: PHY_ScalarType): void;
        /** @remarks IDL: `attribute PHY_ScalarType indicestype;`
         * @remarks C++: `PHY_ScalarType indicestype;` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:553)
         */
        indicestype: PHY_ScalarType;
        constructor(manager?: TrimeshPrimitiveManager);
        /** @remarks IDL: `void lock();`
         * @remarks C++: `void lock();` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:606)
         */
        lock(): void;
        /** @remarks IDL: `void unlock();`
         * @remarks C++: `void unlock();` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:620)
         */
        unlock(): void;
        /** ! 判断此管理器是否仅由三角形组成，这种情况会被特殊优化
         * @remarks IDL: `boolean is_trimesh();`
         * @remarks C++: `bool is_trimesh() const;` (bullet/src/BulletCollision/Gimpact/btGImpactBvh.h:237)
         */
        is_trimesh(): boolean;
        /** @remarks IDL: `long get_vertex_count();`
         * @remarks C++: `int get_vertex_count() const;` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:643)
         */
        get_vertex_count(): number;
        /** @remarks IDL: `void get_indices(long face_index, unsigned long i0, unsigned long i1, unsigned long i2);`
         * @remarks C++: `void get_indices(int, unsigned int &, unsigned int &, unsigned int &) const;` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:648)
         */
        get_indices(face_index: number, i0: number, i1: number, i2: number): void;
        /** @remarks IDL: `void get_vertex(unsigned long vertex_index, [Ref] btVector3 vertex);`
         * @remarks C++: `void get_vertex(unsigned int, btVector3 &) const;` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:666)
         */
        get_vertex(vertex_index: number, vertex: btVector3): void;
        /** @remarks IDL: `void get_bullet_triangle(long prim_index, [Ref] btTriangleShapeEx triangle);`
         * @remarks C++: `void get_bullet_triangle(int, btTriangleShapeEx &) const;` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:703)
         */
        get_bullet_triangle(prim_index: number, triangle: btTriangleShapeEx): void;
    }
    /** ! 此类管理由 btStridingMeshInterface 接口提供的网格的子部分。
     *
     * - 只需将 btStridingMeshInterface 传给 btGImpactMeshShapePart 的构造函数即可创建此形状，然后必须在创建网格后调用 updateBound()
     * - 对此形状进行操作时，必须先调用 <b>lock</b> 再访问三角网格图元，然后调用 <b>unlock</b>
     * - 可以使用此形状处理可变形网格，每次修改网格顶点时调用 postUpdate() 即可。
     * @remarks IDL: `interface btGImpactMeshShapePart`
     * @remarks C++: `class btGImpactMeshShapePart` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:531)
     */
    class btGImpactMeshShapePart extends btGImpactShapeInterface {
        constructor(meshInterface: btStridingMeshInterface, part: number);
        /** @remarks IDL: `TrimeshPrimitiveManager getTrimeshPrimitiveManager();`
         * @remarks C++: `TrimeshPrimitiveManager * getTrimeshPrimitiveManager();` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:810)
         */
        getTrimeshPrimitiveManager(): TrimeshPrimitiveManager;
        /** @remarks IDL: `long getVertexCount();`
         * @remarks C++: `int getVertexCount() const;` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:860)
         */
        getVertexCount(): number;
        /** @remarks IDL: `void getVertex(long vertex_index, [Ref] btVector3 vertex);`
         * @remarks C++: `void getVertex(int, btVector3 &) const;` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:865)
         */
        getVertex(vertex_index: number, vertex: btVector3): void;
        /** @remarks IDL: `long getPart();`
         * @remarks C++: `int getPart() const;` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:892)
         */
        getPart(): number;
    }
    /** ! 此类管理由 btStridingMeshInterface 接口提供的网格。
     *
     * btGImpactMeshShapePart 部件集
     * - 只需将 btStridingMeshInterface 传给 btGImpactMeshShape 的构造函数即可创建此形状，然后必须在创建网格后调用 updateBound()
     *
     * - 可以使用此形状处理可变形网格，每次修改网格顶点时调用 postUpdate() 即可。
     * @remarks IDL: `interface btGImpactMeshShape`
     * @remarks C++: `class btGImpactMeshShape` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:910)
     */
    class btGImpactMeshShape extends btGImpactShapeInterface {
        constructor(meshInterface: btStridingMeshInterface);
        /** @remarks IDL: `btStridingMeshInterface getMeshInterface();`
         * @remarks C++: `btStridingMeshInterface * getMeshInterface();` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:956)
         */
        getMeshInterface(): btStridingMeshInterface;
        /** @remarks IDL: `long getMeshPartCount();`
         * @remarks C++: `int getMeshPartCount() const;` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:966)
         */
        getMeshPartCount(): number;
        /** @remarks IDL: `btGImpactMeshShapePart getMeshPart(long index);`
         * @remarks C++: `btGImpactMeshShapePart * getMeshPart(int);` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:971)
         */
        getMeshPart(index: number): btGImpactMeshShapePart;
        /** @remarks IDL: `long calculateSerializeBufferSize();`
         * @remarks C++: `int calculateSerializeBufferSize() const;` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:1157)
         */
        calculateSerializeBufferSize(): number;
    }
    /** @remarks IDL: `interface btCollisionAlgorithmConstructionInfo`
     * @remarks C++: `class btCollisionAlgorithmConstructionInfo` (bullet/src/BulletCollision/BroadphaseCollision/btCollisionAlgorithm.h:32)
     */
    class btCollisionAlgorithmConstructionInfo {
        constructor();
        constructor(dispatcher: btDispatcher, temp: number);
        get_m_dispatcher1(): btDispatcher;
        set_m_dispatcher1(m_dispatcher1: btDispatcher): void;
        /** @remarks IDL: `attribute btDispatcher m_dispatcher1;`
         * @remarks C++: `btDispatcher * m_dispatcher1;` (bullet/src/BulletCollision/BroadphaseCollision/btCollisionAlgorithm.h:45)
         */
        m_dispatcher1: btDispatcher;
        get_m_manifold(): btPersistentManifold;
        set_m_manifold(m_manifold: btPersistentManifold): void;
        /** @remarks IDL: `attribute btPersistentManifold m_manifold;`
         * @remarks C++: `btPersistentManifold * m_manifold;` (bullet/src/BulletCollision/BroadphaseCollision/btCollisionAlgorithm.h:46)
         */
        m_manifold: btPersistentManifold;
    }
    /** btCollisionAlgorithm 是一种碰撞接口，与宽相和 btDispatcher 兼容。
     * 它跨帧持久存在
     * @remarks IDL: `interface btCollisionAlgorithm`
     * @remarks C++: `class btCollisionAlgorithm` (bullet/src/BulletCollision/BroadphaseCollision/btCollisionAlgorithm.h:55)
     */
    class btCollisionAlgorithm {
    }
    /** 此类尚未启用（开发中），用于更积极地激活物体。
     * @remarks IDL: `interface btActivatingCollisionAlgorithm`
     * @remarks C++: `class btActivatingCollisionAlgorithm` (bullet/src/BulletCollision/CollisionDispatch/btActivatingCollisionAlgorithm.h:22)
     */
    class btActivatingCollisionAlgorithm extends btCollisionAlgorithm {
    }
    class btGImpactCollisionAlgorithm extends btActivatingCollisionAlgorithm {
        constructor(ci: btCollisionAlgorithmConstructionInfo, body0Wrap: btCollisionObjectWrapper, body1Wrap: btCollisionObjectWrapper);
        registerAlgorithm(dispatcher: btCollisionDispatcher): void;
    }
    class btDefaultCollisionConstructionInfo {
        constructor();
    }
    /** btCollisionConfiguration 允许配置 Bullet 碰撞检测
     * 栈分配器、池内存分配器
     * @todo: 描述其含义
     * @remarks IDL: `interface btDefaultCollisionConfiguration`
     * @remarks C++: `class btDefaultCollisionConfiguration` (bullet/src/BulletCollision/CollisionDispatch/btDefaultCollisionConfiguration.h:48)
     */
    class btDefaultCollisionConfiguration {
        constructor(info?: btDefaultCollisionConstructionInfo);
    }
    /** btPersistentManifold 是接触点缓存，只要物体在宽相中重叠就会持续存在。
     * 这些接触点由碰撞窄相生成。
     * 缓存可以为空，或保存 1、2、3 或 4 个点。某些碰撞算法（GJK）可能一次只添加一个点。
     * 更新/刷新旧接触点，必要时将其丢弃（距离变得过大）
     * 当添加超过 4 个点时，按以下规则将缓存缩减为 4 个点：
     * 穿透最深的接触点始终保留，并尽量最大化这些点覆盖的面积
     * 注意，某些物体对可能拥有不止一个接触流形。
     * @remarks IDL: `interface btPersistentManifold`
     * @remarks C++: `class btPersistentManifold` (bullet/src/BulletCollision/NarrowPhaseCollision/btPersistentManifold.h:54)
     */
    class btPersistentManifold {
        constructor();
        /** @remarks IDL: `btCollisionObject getBody0();`
         * @remarks C++: `const btCollisionObject * getBody0() const;` (bullet/src/BulletCollision/NarrowPhaseCollision/btPersistentManifold.h:94)
         */
        getBody0(): btCollisionObject;
        /** @remarks IDL: `btCollisionObject getBody1();`
         * @remarks C++: `const btCollisionObject * getBody1() const;` (bullet/src/BulletCollision/NarrowPhaseCollision/btPersistentManifold.h:95)
         */
        getBody1(): btCollisionObject;
        /** @remarks IDL: `long getNumContacts();`
         * @remarks C++: `int getNumContacts() const;` (bullet/src/BulletCollision/NarrowPhaseCollision/btPersistentManifold.h:109)
         */
        getNumContacts(): number;
        /** @remarks IDL: `btManifoldPoint getContactPoint(long index);`
         * @remarks C++: `const btManifoldPoint & getContactPoint(int) const;` (bullet/src/BulletCollision/NarrowPhaseCollision/btPersistentManifold.h:117)
         */
        getContactPoint(index: number): btManifoldPoint;
    }
    /** btDispatcher 接口类可与宽相结合，为重叠对分派计算。
     * 例如，用于成对碰撞检测、计算存储在 btPersistentManifold 中的接触点或用户回调（游戏逻辑）。
     * @remarks IDL: `interface btDispatcher`
     * @remarks C++: `class btDispatcher` (bullet/src/BulletCollision/BroadphaseCollision/btDispatcher.h:69)
     */
    class btDispatcher {
        /** @remarks IDL: `long getNumManifolds();`
         * @remarks C++: `int getNumManifolds() const;` (bullet/src/BulletCollision/BroadphaseCollision/btDispatcher.h:90)
         */
        getNumManifolds(): number;
        /** @remarks IDL: `btPersistentManifold getManifoldByIndexInternal(long index);`
         * @remarks C++: `btPersistentManifold * getManifoldByIndexInternal(int);` (bullet/src/BulletCollision/BroadphaseCollision/btDispatcher.h:92)
         */
        getManifoldByIndexInternal(index: number): btPersistentManifold;
    }
    /** btCollisionDispatcher 支持处理凸凸和凸凹碰撞对的算法。
     * 撞击时间、最近点和穿透深度。
     * @remarks IDL: `interface btCollisionDispatcher`
     * @remarks C++: `class btCollisionDispatcher` (bullet/src/BulletCollision/CollisionDispatch/btCollisionDispatcher.h:36)
     */
    class btCollisionDispatcher extends btDispatcher {
        constructor(conf: btDefaultCollisionConfiguration);
    }
    /** btOverlappingPairCallback 类是额外的可选宽相用户回调，用于添加/移除重叠对，接口与 btOverlappingPairCache 类似。
     * @remarks IDL: `interface btOverlappingPairCallback`
     * @remarks C++: `class btOverlappingPairCallback` (bullet/src/BulletCollision/BroadphaseCollision/btOverlappingPairCallback.h:24)
     */
    class btOverlappingPairCallback {
    }
    /** btOverlappingPairCache 提供重叠对管理（添加、移除、存储）接口，供 btBroadphaseInterface 宽相使用。
     * btHashedOverlappingPairCache 和 btSortedOverlappingPairCache 类是两种实现。
     * @remarks IDL: `interface btOverlappingPairCache`
     * @remarks C++: `class btOverlappingPairCache` (bullet/src/BulletCollision/BroadphaseCollision/btOverlappingPairCache.h:60)
     */
    class btOverlappingPairCache {
        /** @remarks IDL: `void setInternalGhostPairCallback(btOverlappingPairCallback ghostPairCallback);`
         * @remarks C++: `void setInternalGhostPairCallback(btOverlappingPairCallback *);` (bullet/src/BulletCollision/BroadphaseCollision/btOverlappingPairCache.h:85)
         */
        setInternalGhostPairCallback(ghostPairCallback: btOverlappingPairCallback): void;
        /** @remarks IDL: `float getNumOverlappingPairs();`
         * @remarks C++: `int getNumOverlappingPairs() const;` (bullet/src/BulletCollision/BroadphaseCollision/btOverlappingPairCache.h:73)
         */
        getNumOverlappingPairs(): number;
    }
    /** btAxisSweep3 是 3D 轴扫描剪枝宽相的高效实现。
     * 它使用数组而不是列表来存储 3 个轴。它还使用 16 位整数坐标而不是浮点数。
     * 对于大型世界和大量物体，请改用 bt32BitAxisSweep3 或 btDbvtBroadphase。bt32BitAxisSweep3 精度更高，可支持超过 16384 个物体，代价是更多内存和一点性能损失。
     * @remarks IDL: `interface btAxisSweep3`
     * @remarks C++: `class btAxisSweep3` (bullet/src/BulletCollision/BroadphaseCollision/btAxisSweep3.h:1031)
     */
    class btAxisSweep3 {
        constructor(worldAabbMin: btVector3, worldAabbMax: btVector3, maxHandles?: number, pairCache?: btOverlappingPairCache, disableRaycastAccelerator?: boolean);
    }
    /** btBroadphaseInterface 类提供检测 aabb 重叠对象对的接口。
     * 此宽相接口的一些实现包括 btAxisSweep3、bt32BitAxisSweep3 和 btDbvtBroadphase。
     * 实际的重叠对管理、存储、添加和移除对由 btOverlappingPairCache 类处理。
     * @remarks IDL: `interface btBroadphaseInterface`
     * @remarks C++: `class btBroadphaseInterface` (bullet/src/BulletCollision/BroadphaseCollision/btBroadphaseInterface.h:51)
     */
    class btBroadphaseInterface {
        /** @remarks IDL: `btOverlappingPairCache getOverlappingPairCache();`
         * @remarks C++: `btOverlappingPairCache * getOverlappingPairCache();` (bullet/src/BulletCollision/BroadphaseCollision/btBroadphaseInterface.h:68)
         */
        getOverlappingPairCache(): btOverlappingPairCache;
    }
    /** btCollisionConfiguration 允许配置 Bullet 碰撞检测
     * 栈分配器大小、默认碰撞算法和持久流形池大小
     * @todo: 描述其含义
     * @remarks IDL: `interface btCollisionConfiguration`
     * @remarks C++: `class btCollisionConfiguration` (bullet/src/BulletCollision/CollisionDispatch/btCollisionConfiguration.h:26)
     */
    class btCollisionConfiguration {
    }
    /** btDbvtBroadphase 使用两个动态 AABB 包围体层次/树（参见 btDbvt）实现宽相。
     * 一棵树用于静态/不移动的物体，另一棵树用于动态物体。物体可以从一棵树移动到另一棵。
     * 这是非常快的宽相，尤其适用于许多物体都在移动的高度动态世界。其插入/添加和移除物体的速度通常快于扫描剪枝宽相 btAxisSweep3 和 bt32BitAxisSweep3。
     * @remarks IDL: `interface btDbvtBroadphase`
     * @remarks C++: `class btDbvtBroadphase` (bullet/src/BulletCollision/BroadphaseCollision/btDbvtBroadphase.h:62)
     */
    class btDbvtBroadphase extends btBroadphaseInterface {
        constructor();
    }
    class btBroadphaseProxy {
        get_m_collisionFilterGroup(): number;
        set_m_collisionFilterGroup(m_collisionFilterGroup: number): void;
        m_collisionFilterGroup: number;
        get_m_collisionFilterMask(): number;
        set_m_collisionFilterMask(m_collisionFilterMask: number): void;
        m_collisionFilterMask: number;
    }
    /** btRigidBodyConstructionInfo 结构提供创建刚体所需的信息。将质量设为零会创建固定（非动态）刚体。
     * 对于动态物体，可以使用碰撞形状近似局部惯性张量，否则使用零向量（默认参数）
     * 可以使用运动状态在物理对象和图形对象之间同步世界变换。
     * 如果提供了运动状态，刚体将从运动状态初始化其初始世界变换，
     * m_startWorldTransform 仅在未提供运动状态时使用。
     * @remarks IDL: `interface btRigidBodyConstructionInfo`
     * @remarks C++: `class btRigidBodyConstructionInfo` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:116)
     */
    class btRigidBodyConstructionInfo {
        constructor(mass: number, motionState: btMotionState, collisionShape: btCollisionShape, localInertia?: btVector3);
        get_m_linearDamping(): number;
        set_m_linearDamping(m_linearDamping: number): void;
        /** @remarks IDL: `attribute float m_linearDamping;`
         * @remarks C++: `btScalar m_linearDamping;` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:127)
         */
        m_linearDamping: number;
        get_m_angularDamping(): number;
        set_m_angularDamping(m_angularDamping: number): void;
        /** @remarks IDL: `attribute float m_angularDamping;`
         * @remarks C++: `btScalar m_angularDamping;` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:128)
         */
        m_angularDamping: number;
        get_m_friction(): number;
        set_m_friction(m_friction: number): void;
        /** 摩擦系数非零时仿真效果最佳
         * @remarks IDL: `attribute float m_friction;`
         * @remarks C++: `btScalar m_friction;` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:131)
         */
        m_friction: number;
        get_m_rollingFriction(): number;
        set_m_rollingFriction(m_rollingFriction: number): void;
        /** m_rollingFriction 可防止球体、圆柱和胶囊等圆滑形状永远滚动。
         * 用法参见 Bullet/Demos/RollingFrictionDemo
         * @remarks IDL: `attribute float m_rollingFriction;`
         * @remarks C++: `btScalar m_rollingFriction;` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:134)
         */
        m_rollingFriction: number;
        get_m_restitution(): number;
        set_m_restitution(m_restitution: number): void;
        /** 恢复系数为零时仿真效果最佳。
         * @remarks IDL: `attribute float m_restitution;`
         * @remarks C++: `btScalar m_restitution;` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:136)
         */
        m_restitution: number;
        get_m_linearSleepingThreshold(): number;
        set_m_linearSleepingThreshold(m_linearSleepingThreshold: number): void;
        /** @remarks IDL: `attribute float m_linearSleepingThreshold;`
         * @remarks C++: `btScalar m_linearSleepingThreshold;` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:138)
         */
        m_linearSleepingThreshold: number;
        get_m_angularSleepingThreshold(): number;
        set_m_angularSleepingThreshold(m_angularSleepingThreshold: number): void;
        /** @remarks IDL: `attribute float m_angularSleepingThreshold;`
         * @remarks C++: `btScalar m_angularSleepingThreshold;` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:139)
         */
        m_angularSleepingThreshold: number;
        get_m_additionalDamping(): boolean;
        set_m_additionalDamping(m_additionalDamping: boolean): void;
        /** 额外阻尼有助于避免低通抖动运动，并提高布娃娃等的稳定性。
         * 这种阻尼并不理想，因此一旦刚体动力学系统的整体仿真质量提升，它就应该被废弃
         * @remarks IDL: `attribute boolean m_additionalDamping;`
         * @remarks C++: `bool m_additionalDamping;` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:143)
         */
        m_additionalDamping: boolean;
        get_m_additionalDampingFactor(): number;
        set_m_additionalDampingFactor(m_additionalDampingFactor: number): void;
        /** @remarks IDL: `attribute float m_additionalDampingFactor;`
         * @remarks C++: `btScalar m_additionalDampingFactor;` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:144)
         */
        m_additionalDampingFactor: number;
        get_m_additionalLinearDampingThresholdSqr(): number;
        set_m_additionalLinearDampingThresholdSqr(m_additionalLinearDampingThresholdSqr: number): void;
        /** @remarks IDL: `attribute float m_additionalLinearDampingThresholdSqr;`
         * @remarks C++: `btScalar m_additionalLinearDampingThresholdSqr;` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:145)
         */
        m_additionalLinearDampingThresholdSqr: number;
        get_m_additionalAngularDampingThresholdSqr(): number;
        set_m_additionalAngularDampingThresholdSqr(m_additionalAngularDampingThresholdSqr: number): void;
        /** @remarks IDL: `attribute float m_additionalAngularDampingThresholdSqr;`
         * @remarks C++: `btScalar m_additionalAngularDampingThresholdSqr;` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:146)
         */
        m_additionalAngularDampingThresholdSqr: number;
        get_m_additionalAngularDampingFactor(): number;
        set_m_additionalAngularDampingFactor(m_additionalAngularDampingFactor: number): void;
        /** @remarks IDL: `attribute float m_additionalAngularDampingFactor;`
         * @remarks C++: `btScalar m_additionalAngularDampingFactor;` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:147)
         */
        m_additionalAngularDampingFactor: number;
    }
    /** btRigidBody 是刚体对象的主类。它派生自 btCollisionObject，因此保留着指向 btCollisionShape 的指针。
     * 为提升性能和内存使用，建议尽可能共享 btCollisionShape 对象。
     * 刚体有 3 种类型：
     * - A) 动态刚体，具有正质量。运动由刚体动力学控制。
     * - B) 质量为零的固定物体。它们不会移动（本质上是碰撞体）
     * - C) 运动学物体，即没有质量但用户可以移动的物体。存在单向交互，Bullet 根据时间步长以及前后的世界变换计算速度。
     * 当速度低于阈值并持续给定时间时，Bullet 会自动停用动态刚体。
     * 已停用（休眠）的刚体不会消耗任何处理时间，只对宽相碰撞检测有轻微影响（以便活动物体能够激活/唤醒休眠物体）
     * @remarks IDL: `interface btRigidBody`
     * @remarks C++: `class btRigidBody` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:59)
     */
    class btRigidBody extends btCollisionObject {
        constructor(constructionInfo: btRigidBodyConstructionInfo);
        /** @remarks IDL: `btTransform getCenterOfMassTransform();`
         * @remarks C++: `const btTransform & getCenterOfMassTransform() const;` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:365)
         */
        getCenterOfMassTransform(): btTransform;
        /** @remarks IDL: `void setCenterOfMassTransform([Const, Ref] btTransform xform);`
         * @remarks C++: `void setCenterOfMassTransform(const btTransform &);` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:274)
         */
        setCenterOfMassTransform(xform: btTransform): void;
        /** @remarks IDL: `void setSleepingThresholds(float linear, float angular);`
         * @remarks C++: `void setSleepingThresholds(btScalar, btScalar);` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:307)
         */
        setSleepingThresholds(linear: number, angular: number): void;
        /** @remarks IDL: `float getLinearDamping();`
         * @remarks C++: `btScalar getLinearDamping() const;` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:226)
         */
        getLinearDamping(): number;
        /** @remarks IDL: `float getAngularDamping();`
         * @remarks C++: `btScalar getAngularDamping() const;` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:231)
         */
        getAngularDamping(): number;
        /** @remarks IDL: `void setDamping(float lin_damping, float ang_damping);`
         * @remarks C++: `void setDamping(btScalar, btScalar);` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:224)
         */
        setDamping(lin_damping: number, ang_damping: number): void;
        /** @remarks IDL: `void setMassProps(float mass, [Const, Ref] btVector3 inertia);`
         * @remarks C++: `void setMassProps(btScalar, const btVector3 &);` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:256)
         */
        setMassProps(mass: number, inertia: btVector3): void;
        /** @remarks IDL: `btVector3 getLinearFactor();`
         * @remarks C++: `const btVector3 & getLinearFactor() const;` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:258)
         */
        getLinearFactor(): btVector3;
        /** @remarks IDL: `void setLinearFactor([Const, Ref] btVector3 linearFactor);`
         * @remarks C++: `void setLinearFactor(const btVector3 &);` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:262)
         */
        setLinearFactor(linearFactor: btVector3): void;
        /** @remarks IDL: `void applyTorque([Const, Ref] btVector3 torque);`
         * @remarks C++: `void applyTorque(const btVector3 &);` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:313)
         */
        applyTorque(torque: btVector3): void;
        /** XXX AMMO 对 bullet 的本地新增
         * @remarks IDL: `void applyLocalTorque([Const, Ref] btVector3 torque);`
         * @remarks C++: `void applyLocalTorque(const btVector3 &);` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:319)
         */
        applyLocalTorque(torque: btVector3): void;
        /** @remarks IDL: `void applyForce([Const, Ref] btVector3 force, [Const, Ref] btVector3 rel_pos);`
         * @remarks C++: `void applyForce(const btVector3 &, const btVector3 &);` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:324)
         */
        applyForce(force: btVector3, rel_pos: btVector3): void;
        /** @remarks IDL: `void applyCentralForce([Const, Ref] btVector3 force);`
         * @remarks C++: `void applyCentralForce(const btVector3 &);` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:276)
         */
        applyCentralForce(force: btVector3): void;
        /** XXX AMMO 对 bullet 的本地新增
         * @remarks IDL: `void applyCentralLocalForce([Const, Ref] btVector3 force);`
         * @remarks C++: `void applyCentralLocalForce(const btVector3 &);` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:282)
         */
        applyCentralLocalForce(force: btVector3): void;
        /** @remarks IDL: `void applyTorqueImpulse([Const, Ref] btVector3 torque);`
         * @remarks C++: `void applyTorqueImpulse(const btVector3 &);` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:335)
         */
        applyTorqueImpulse(torque: btVector3): void;
        /** @remarks IDL: `void applyImpulse([Const, Ref] btVector3 impulse, [Const, Ref] btVector3 rel_pos);`
         * @remarks C++: `void applyImpulse(const btVector3 &, const btVector3 &);` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:340)
         */
        applyImpulse(impulse: btVector3, rel_pos: btVector3): void;
        /** @remarks IDL: `void applyCentralImpulse([Const, Ref] btVector3 impulse);`
         * @remarks C++: `void applyCentralImpulse(const btVector3 &);` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:330)
         */
        applyCentralImpulse(impulse: btVector3): void;
        /** @remarks IDL: `void updateInertiaTensor();`
         * @remarks C++: `void updateInertiaTensor();` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:358)
         */
        updateInertiaTensor(): void;
        /** @remarks IDL: `float getInvMass();`
         * @remarks C++: `btScalar getInvMass() const;` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:267)
         */
        getInvMass(): number;
        /** @remarks IDL: `btVector3 getInvInertiaDiagLocal();`
         * @remarks C++: `const btVector3 & getInvInertiaDiagLocal() const;` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:297)
         */
        getInvInertiaDiagLocal(): btVector3;
        /** @remarks IDL: `btMatrix3x3 getInvInertiaTensorWorld();`
         * @remarks C++: `const btMatrix3x3 & getInvInertiaTensorWorld() const;` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:268)
         */
        getInvInertiaTensorWorld(): btMatrix3x3;
        /** @remarks IDL: `btVector3 getLinearVelocity();`
         * @remarks C++: `const btVector3 & getLinearVelocity() const;` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:368)
         */
        getLinearVelocity(): btVector3;
        /** @remarks IDL: `btVector3 getAngularVelocity();`
         * @remarks C++: `const btVector3 & getAngularVelocity() const;` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:371)
         */
        getAngularVelocity(): btVector3;
        /** @remarks IDL: `void setLinearVelocity([Const, Ref] btVector3 lin_vel);`
         * @remarks C++: `void setLinearVelocity(const btVector3 &);` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:376)
         */
        setLinearVelocity(lin_vel: btVector3): void;
        /** @remarks IDL: `void setAngularVelocity([Const, Ref] btVector3 ang_vel);`
         * @remarks C++: `void setAngularVelocity(const btVector3 &);` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:382)
         */
        setAngularVelocity(ang_vel: btVector3): void;
        /** btMotionState 允许自动同步活动物体的世界变换
         * @remarks IDL: `btMotionState getMotionState();`
         * @remarks C++: `btMotionState * getMotionState();` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:480)
         */
        getMotionState(): btMotionState;
        /** @remarks IDL: `void setMotionState(btMotionState motionState);`
         * @remarks C++: `void setMotionState(btMotionState *);` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:488)
         */
        setMotionState(motionState: btMotionState): void;
        /** @remarks IDL: `btVector3 getAngularFactor();`
         * @remarks C++: `const btVector3 & getAngularFactor() const;` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:510)
         */
        getAngularFactor(): btVector3;
        /** @remarks IDL: `void setAngularFactor([Const, Ref] btVector3 angularFactor);`
         * @remarks C++: `void setAngularFactor(const btVector3 &);` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:499)
         */
        setAngularFactor(angularFactor: btVector3): void;
        /** 为保持碰撞检测与动力学分离，我们不存储刚体指针
         * 但刚体派生自 btCollisionObject，因此可以安全地执行向上转型
         * @remarks IDL: `btRigidBody upcast(btCollisionObject colObj);`
         * @remarks C++: `const btRigidBody * upcast(const btCollisionObject *);` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:197)
         */
        upcast(colObj: btCollisionObject): btRigidBody;
        /** @remarks IDL: `void getAabb([Ref] btVector3 aabbMin, [Ref] btVector3 aabbMax);`
         * @remarks C++: `void getAabb(btVector3 &, btVector3 &) const;` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:403)
         */
        getAabb(aabbMin: btVector3, aabbMax: btVector3): void;
        /** @remarks IDL: `void applyGravity();`
         * @remarks C++: `void applyGravity();` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:215)
         */
        applyGravity(): void;
        /** @remarks IDL: `btVector3 getGravity();`
         * @remarks C++: `const btVector3 & getGravity() const;` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:219)
         */
        getGravity(): btVector3;
        /** @remarks IDL: `void proceedToTransform([Const, Ref] btTransform newTrans);`
         * @remarks C++: `void proceedToTransform(const btTransform &);` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:193)
         */
        proceedToTransform(newTrans: btTransform): void;
        /** @remarks IDL: `float computeImpulseDenominator([Const, Ref] btVector3 pos, [Const, Ref] btVector3 normal);`
         * @remarks C++: `btScalar computeImpulseDenominator(const btVector3 &, const btVector3 &) const;` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:409)
         */
        computeImpulseDenominator(pos: btVector3, normal: btVector3): number;
        /** @remarks IDL: `btTypedConstraint getConstraintRef(long index);`
         * @remarks C++: `btTypedConstraint * getConstraintRef(int);` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:526)
         */
        getConstraintRef(index: number): btTypedConstraint;
        /** @remarks IDL: `void setGravity([Const, Ref] btVector3 acceleration);`
         * @remarks C++: `void setGravity(const btVector3 &);` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:217)
         */
        setGravity(acceleration: btVector3): void;
        /** @remarks IDL: `btBroadphaseProxy getBroadphaseProxy();`
         * @remarks C++: `const btBroadphaseProxy * getBroadphaseProxy() const;` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:466)
         */
        getBroadphaseProxy(): btBroadphaseProxy;
        /** @remarks IDL: `void clearForces();`
         * @remarks C++: `void clearForces();` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:352)
         */
        clearForces(): void;
        /** @remarks IDL: `void setFlags(long flags);`
         * @remarks C++: `void setFlags(int);` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:536)
         */
        setFlags(flags: number): void;
        /** @remarks IDL: `long getFlags();`
         * @remarks C++: `int getFlags() const;` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:541)
         */
        getFlags(): number;
        /** @remarks IDL: `btVector3 getCenterOfMassPosition();`
         * @remarks C++: `const btVector3 & getCenterOfMassPosition() const;` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:360)
         */
        getCenterOfMassPosition(): btVector3;
        /** @remarks IDL: `btQuaternion getOrientation();`
         * @remarks C++: `btQuaternion getOrientation() const;` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:363)
         */
        getOrientation(): btQuaternion;
        /** @remarks IDL: `btVector3 getTotalForce();`
         * @remarks C++: `const btVector3 & getTotalForce() const;` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:287)
         */
        getTotalForce(): btVector3;
        /** @remarks IDL: `btVector3 getTotalTorque();`
         * @remarks C++: `const btVector3 & getTotalTorque() const;` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:292)
         */
        getTotalTorque(): btVector3;
        /** @remarks IDL: `void setInvInertiaDiagLocal([Const, Ref] btVector3 diagInvInertia);`
         * @remarks C++: `void setInvInertiaDiagLocal(const btVector3 &);` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:302)
         */
        setInvInertiaDiagLocal(diagInvInertia: btVector3): void;
        /** @remarks IDL: `btVector3 getVelocityInLocalPoint([Const, Ref] btVector3 rel_pos);`
         * @remarks C++: `btVector3 getVelocityInLocalPoint(const btVector3 &) const;` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:388)
         */
        getVelocityInLocalPoint(rel_pos: btVector3): btVector3;
        /** @remarks IDL: `void translate([Const, Ref] btVector3 v);`
         * @remarks C++: `void translate(const btVector3 &);` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:397)
         */
        translate(v: btVector3): void;
        /** @remarks IDL: `long getNumConstraintRefs();`
         * @remarks C++: `int getNumConstraintRefs() const;` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:531)
         */
        getNumConstraintRefs(): number;
        /** @remarks IDL: `void addConstraintRef(btTypedConstraint c);`
         * @remarks C++: `void addConstraintRef(btTypedConstraint *);` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:523)
         */
        addConstraintRef(c: btTypedConstraint): void;
        /** @remarks IDL: `void removeConstraintRef(btTypedConstraint c);`
         * @remarks C++: `void removeConstraintRef(btTypedConstraint *);` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:524)
         */
        removeConstraintRef(c: btTypedConstraint): void;
        /** @remarks IDL: `btVector3 computeGyroscopicForce(float maxGyroscopicForce);`
         * @remarks C++: `btVector3 computeGyroscopicForce(btScalar) const;` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:546)
         */
        computeGyroscopicForce(maxGyroscopicForce: number): btVector3;
        /** 此刚体是否已添加到 btCollisionWorld/btDynamicsWorld/btBroadphase？
         * @remarks IDL: `boolean isInWorld();`
         * @remarks C++: `bool isInWorld() const;` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:516)
         */
        isInWorld(): boolean;
        /** @remarks IDL: `float getLinearSleepingThreshold();`
         * @remarks C++: `btScalar getLinearSleepingThreshold() const;` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:236)
         */
        getLinearSleepingThreshold(): number;
        /** @remarks IDL: `float getAngularSleepingThreshold();`
         * @remarks C++: `btScalar getAngularSleepingThreshold() const;` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:241)
         */
        getAngularSleepingThreshold(): number;
    }
    class btConstraintSetting {
        constructor();
        get_m_tau(): number;
        set_m_tau(m_tau: number): void;
        m_tau: number;
        get_m_damping(): number;
        set_m_damping(m_damping: number): void;
        m_damping: number;
        get_m_impulseClamp(): number;
        set_m_impulseClamp(m_impulseClamp: number): void;
        m_impulseClamp: number;
    }
    /** TypedConstraint 是 Bullet 约束和车辆的基类
     * @remarks IDL: `interface btTypedConstraint`
     * @remarks C++: `class btTypedConstraint` (bullet/src/BulletDynamics/ConstraintSolver/btTypedConstraint.h:76)
     */
    class btTypedConstraint {
        /** enableFeedback 允许读取施加的线性和角冲量
         * 使用 getAppliedImpulse、getAppliedLinearImpulse 和 getAppliedAngularImpulse 读取反馈信息
         * @remarks IDL: `void enableFeedback(boolean needsFeedback);`
         * @remarks C++: `void enableFeedback(bool);` (bullet/src/BulletDynamics/ConstraintSolver/btTypedConstraint.h:322)
         */
        enableFeedback(needsFeedback: boolean): void;
        /** @remarks IDL: `float getBreakingImpulseThreshold();`
         * @remarks C++: `btScalar getBreakingImpulseThreshold() const;` (bullet/src/BulletDynamics/ConstraintSolver/btTypedConstraint.h:221)
         */
        getBreakingImpulseThreshold(): number;
        /** @remarks IDL: `void setBreakingImpulseThreshold([Const] float threshold);`
         * @remarks C++: `void setBreakingImpulseThreshold(btScalar);` (bullet/src/BulletDynamics/ConstraintSolver/btTypedConstraint.h:226)
         */
        setBreakingImpulseThreshold(threshold: number): void;
        /** 返回参数的局部值
         * @remarks IDL: `float getParam(long num, long axis);`
         * @remarks C++: `btScalar getParam(int, int) const;` (bullet/src/BulletDynamics/ConstraintSolver/btTypedConstraint.h:354)
         */
        getParam(num: number, axis: number): number;
        /** 覆盖参数的全局默认值（如 ERP 或 CFM），可选提供轴（0..5）。
         * 如果未提供轴，则使用此约束的默认轴。
         * @remarks IDL: `void setParam(long num, float value, long axis);`
         * @remarks C++: `void setParam(int, btScalar, int);` (bullet/src/BulletDynamics/ConstraintSolver/btTypedConstraint.h:351)
         */
        setParam(num: number, value: number, axis: number): void;
        /** @remarks IDL: `long getConstraintType();`
         * @remarks C++: `btTypedConstraintType getConstraintType() const;` (bullet/src/BulletDynamics/ConstraintSolver/btTypedConstraint.h:335)
         */
        getConstraintType(): number;
        /** getAppliedImpulse 是估计的总施加冲量。
         * 此反馈可用于判断约束是否断裂或播放声音。
         * @remarks IDL: `float getAppliedImpulse();`
         * @remarks C++: `btScalar getAppliedImpulse() const;` (bullet/src/BulletDynamics/ConstraintSolver/btTypedConstraint.h:329)
         */
        getAppliedImpulse(): number;
        /** @remarks IDL: `long getUserConstraintType();`
         * @remarks C++: `int getUserConstraintType() const;` (bullet/src/BulletDynamics/ConstraintSolver/btTypedConstraint.h:264)
         */
        getUserConstraintType(): number;
        /** @remarks IDL: `void setUserConstraintType(long userConstraintType);`
         * @remarks C++: `void setUserConstraintType(int);` (bullet/src/BulletDynamics/ConstraintSolver/btTypedConstraint.h:269)
         */
        setUserConstraintType(userConstraintType: number): void;
        /** @remarks IDL: `long getUserConstraintId();`
         * @remarks C++: `int getUserConstraintId() const;` (bullet/src/BulletDynamics/ConstraintSolver/btTypedConstraint.h:279)
         */
        getUserConstraintId(): number;
        /** @remarks IDL: `void setUserConstraintId(long uid);`
         * @remarks C++: `void setUserConstraintId(int);` (bullet/src/BulletDynamics/ConstraintSolver/btTypedConstraint.h:274)
         */
        setUserConstraintId(uid: number): void;
        /** @remarks IDL: `boolean isEnabled();`
         * @remarks C++: `bool isEnabled() const;` (bullet/src/BulletDynamics/ConstraintSolver/btTypedConstraint.h:231)
         */
        isEnabled(): boolean;
        /** @remarks IDL: `void setEnabled(boolean enabled);`
         * @remarks C++: `void setEnabled(bool);` (bullet/src/BulletDynamics/ConstraintSolver/btTypedConstraint.h:236)
         */
        setEnabled(enabled: boolean): void;
        /**
         * 设置单向约束模式（对 btPoint2PointConstraint 与 btSphericalConeRodConstraint 生效，其他约束类型会被置回 0）。
         * 0 = 双向（默认）；1 = 仅约束/驱动 bodyB，bodyA 的求解端不受反力；2 = 仅约束/驱动 bodyA，bodyB 的求解端不受反力。
         * 非 0/1/2 的 mode 会归一为 0。
         * @remarks IDL: `void setOneWayMode(long mode);`
         * @remarks C++: `void setOneWayMode(int mode);` (bullet/src/BulletDynamics/ConstraintSolver/btTypedConstraint.h:168)
         */
        setOneWayMode(mode: number): void;
        /**
         * 读取当前单向约束模式（0=双向，1=A→B，2=B→A）。
         * @remarks IDL: `long getOneWayMode();`
         * @remarks C++: `int getOneWayMode() const;` (bullet/src/BulletDynamics/ConstraintSolver/btTypedConstraint.h:179)
         */
        getOneWayMode(): number;
    }
    type btConstraintParams = "BT_CONSTRAINT_ERP" | "BT_CONSTRAINT_STOP_ERP" | "BT_CONSTRAINT_CFM" | "BT_CONSTRAINT_STOP_CFM";
    /** 两个刚体之间的点对点约束，各自带有一个描述局部空间中 'ballsocket' 位置的枢轴点
     * @remarks IDL: `interface btPoint2PointConstraint`
     * @remarks C++: `class btPoint2PointConstraint` (bullet/src/BulletDynamics/ConstraintSolver/btPoint2PointConstraint.h:54)
     */
    class btPoint2PointConstraint extends btTypedConstraint {
        constructor(rbA: btRigidBody, rbB: btRigidBody, pivotInA: btVector3, pivotInB: btVector3);
        constructor(rbA: btRigidBody, pivotInA: btVector3);
        /** @remarks IDL: `void setPivotA([Const, Ref] btVector3 pivotA);`
         * @remarks C++: `void setPivotA(const btVector3 &);` (bullet/src/BulletDynamics/ConstraintSolver/btPoint2PointConstraint.h:94)
         */
        setPivotA(pivotA: btVector3): void;
        /** @remarks IDL: `void setPivotB([Const, Ref] btVector3 pivotB);`
         * @remarks C++: `void setPivotB(const btVector3 &);` (bullet/src/BulletDynamics/ConstraintSolver/btPoint2PointConstraint.h:99)
         */
        setPivotB(pivotB: btVector3): void;
        /** @remarks IDL: `btVector3 getPivotInA();`
         * @remarks C++: `const btVector3 & getPivotInA() const;` (bullet/src/BulletDynamics/ConstraintSolver/btPoint2PointConstraint.h:104)
         */
        getPivotInA(): btVector3;
        /** @remarks IDL: `btVector3 getPivotInB();`
         * @remarks C++: `const btVector3 & getPivotInB() const;` (bullet/src/BulletDynamics/ConstraintSolver/btPoint2PointConstraint.h:109)
         */
        getPivotInB(): btVector3;
        get_m_setting(): btConstraintSetting;
        set_m_setting(m_setting: btConstraintSetting): void;
        /** @remarks IDL: `attribute btConstraintSetting m_setting;`
         * @remarks C++: `btConstraintSetting m_setting;` (bullet/src/BulletDynamics/ConstraintSolver/btPoint2PointConstraint.h:75)
         */
        m_setting: btConstraintSetting;
    }
    /** btGeneric6DofConstraint 位于两个刚体之间，各自带有一个描述局部空间中轴位置的枢轴点
     *
     * btGeneric6DofConstraint 可让 6 个自由度中的任意一个保持“自由”或“锁定”。
     * 目前此限制支持旋转马达<br>
     * <ul>
     * <li> 对于线性限制，使用 btGeneric6DofConstraint.setLinearUpperLimit、btGeneric6DofConstraint.setLinearLowerLimit。可以通过 btGeneric6DofConstraint.getTranslationalLimitMotor 方法获取 btTranslationalLimitMotor 结构来设置参数。
     * 目前不支持平移马达。将来可能会支持。 </li>
     *
     * <li> 对于角度限制，使用 btRotationalLimitMotor 结构来配置限制。
     * 可通过 btGeneric6DofConstraint.getLimitMotor 方法访问，
     * 这带来了对限制参数和马达的支持。 </li>
     *
     * <li> 角度限制有以下可能范围：
     * <table border=1 >
     * <tr>
     * 	<td><b>轴</b></td>
     * 	<td><b>最小角度</b></td>
     * 	<td><b>最大角度</b></td>
     * </tr><tr>
     * 	<td>X</td>
     * 	<td>-PI</td>
     * 	<td>PI</td>
     * </tr><tr>
     * 	<td>Y</td>
     * 	<td>-PI/2</td>
     * 	<td>PI/2</td>
     * </tr><tr>
     * 	<td>Z</td>
     * 	<td>-PI</td>
     * 	<td>PI</td>
     * </tr>
     * </table>
     * </li>
     * </ul>
     * @remarks IDL: `interface btGeneric6DofConstraint`
     * @remarks C++: `class btGeneric6DofConstraint` (bullet/src/BulletDynamics/ConstraintSolver/btGeneric6DofConstraint.h:279)
     */
    class btGeneric6DofConstraint extends btTypedConstraint {
        constructor(rbA: btRigidBody, rbB: btRigidBody, frameInA: btTransform, frameInB: btTransform, useLinearFrameReferenceFrameA: boolean);
        constructor(rbB: btRigidBody, frameInB: btTransform, useLinearFrameReferenceFrameB: boolean);
        /** @remarks IDL: `void setLinearLowerLimit([Const, Ref] btVector3 linearLower);`
         * @remarks C++: `void setLinearLowerLimit(const btVector3 &);` (bullet/src/BulletDynamics/ConstraintSolver/btGeneric6DofConstraint.h:469)
         */
        setLinearLowerLimit(linearLower: btVector3): void;
        /** @remarks IDL: `void setLinearUpperLimit([Const, Ref] btVector3 linearUpper);`
         * @remarks C++: `void setLinearUpperLimit(const btVector3 &);` (bullet/src/BulletDynamics/ConstraintSolver/btGeneric6DofConstraint.h:479)
         */
        setLinearUpperLimit(linearUpper: btVector3): void;
        /** @remarks IDL: `void setAngularLowerLimit([Const, Ref] btVector3 angularLower);`
         * @remarks C++: `void setAngularLowerLimit(const btVector3 &);` (bullet/src/BulletDynamics/ConstraintSolver/btGeneric6DofConstraint.h:489)
         */
        setAngularLowerLimit(angularLower: btVector3): void;
        /** @remarks IDL: `void setAngularUpperLimit([Const, Ref] btVector3 angularUpper);`
         * @remarks C++: `void setAngularUpperLimit(const btVector3 &);` (bullet/src/BulletDynamics/ConstraintSolver/btGeneric6DofConstraint.h:501)
         */
        setAngularUpperLimit(angularUpper: btVector3): void;
        /** @remarks IDL: `btTransform getFrameOffsetA();`
         * @remarks C++: `const btTransform & getFrameOffsetA() const;` (bullet/src/BulletDynamics/ConstraintSolver/btGeneric6DofConstraint.h:392)
         */
        getFrameOffsetA(): btTransform;
        /** 设置刚体 A 的帧偏移，并立即刷新缓存的变换
         * @remarks IDL: `void setFrameOffsetA([Const, Ref] btTransform frameOffset);`
         * @remarks C++: `void setFrameOffsetA(const btTransform &);` (bullet/src/BulletDynamics/ConstraintSolver/btGeneric6DofConstraint.h:414)
         */
        setFrameOffsetA(frameOffset: btTransform): void;
        /** 设置刚体 B 的帧偏移，并立即刷新缓存的变换
         * @remarks IDL: `void setFrameOffsetB([Const, Ref] btTransform frameOffset);`
         * @remarks C++: `void setFrameOffsetB(const btTransform &);` (bullet/src/BulletDynamics/ConstraintSolver/btGeneric6DofConstraint.h:421)
         */
        setFrameOffsetB(frameOffset: btTransform): void;
        /** @remarks IDL: `btTransform getFrameOffsetB();`
         * @remarks C++: `const btTransform & getFrameOffsetB() const;` (bullet/src/BulletDynamics/ConstraintSolver/btGeneric6DofConstraint.h:397)
         */
        getFrameOffsetB(): btTransform;
    }
    /** enableSpring() 和 setStiffness() 中使用的 DOF 索引含义如下：
     * 0 : 平移 X
     * 1 : 平移 Y
     * 2 : 平移 Z
     * 3 : 绕 X 轴旋转（第 3 次欧拉旋转，绕 X 轴的新位置，范围 [-PI+epsilon, PI-epsilon]）
     * 4 : 绕 Y 轴旋转（第 2 次欧拉旋转，绕 Y 轴的新位置，范围 [-PI/2+epsilon, PI/2-epsilon]）
     * 5 : 绕 Z 轴旋转（第 1 次欧拉旋转，绕 Z 轴，范围 [-PI+epsilon, PI-epsilon]）
     * @remarks IDL: `interface btGeneric6DofSpringConstraint`
     * @remarks C++: `class btGeneric6DofSpringConstraint` (bullet/src/BulletDynamics/ConstraintSolver/btGeneric6DofSpringConstraint.h:44)
     */
    class btGeneric6DofSpringConstraint extends btGeneric6DofConstraint {
        constructor(rbA: btRigidBody, rbB: btRigidBody, frameInA: btTransform, frameInB: btTransform, useLinearFrameReferenceFrameA: boolean);
        constructor(rbB: btRigidBody, frameInB: btTransform, useLinearFrameReferenceFrameB: boolean);
        /** @remarks IDL: `void enableSpring(long index, boolean onOff);`
         * @remarks C++: `void enableSpring(int, bool);` (bullet/src/BulletDynamics/ConstraintSolver/btGeneric6DofSpringConstraint.h:59)
         */
        enableSpring(index: number, onOff: boolean): void;
        /** @remarks IDL: `void setStiffness(long index, float stiffness);`
         * @remarks C++: `void setStiffness(int, btScalar);` (bullet/src/BulletDynamics/ConstraintSolver/btGeneric6DofSpringConstraint.h:60)
         */
        setStiffness(index: number, stiffness: number): void;
        /** @remarks IDL: `void setDamping(long index, float damping);`
         * @remarks C++: `void setDamping(int, btScalar);` (bullet/src/BulletDynamics/ConstraintSolver/btGeneric6DofSpringConstraint.h:61)
         */
        setDamping(index: number, damping: number): void;
        /** 返回指定自由度上弹簧的刚度
         * @remarks IDL: `float getStiffness(long index);`
         * @remarks C++: `btScalar getStiffness(int) const;` (bullet/src/BulletDynamics/ConstraintSolver/btGeneric6DofSpringConstraint.h:62)
         */
        getStiffness(index: number): number;
        /** 返回指定自由度上弹簧的阻尼
         * @remarks IDL: `float getDamping(long index);`
         * @remarks C++: `btScalar getDamping(int) const;` (bullet/src/BulletDynamics/ConstraintSolver/btGeneric6DofSpringConstraint.h:63)
         */
        getDamping(index: number): number;
        /** @remarks IDL: `void setEquilibriumPoint();`
         * @remarks C++: `void setEquilibriumPoint();` (bullet/src/BulletDynamics/ConstraintSolver/btGeneric6DofSpringConstraint.h:64)
         */
        setEquilibriumPoint(index: number, val: number): void;
        /** @remarks IDL: `void setEquilibriumPoint();`
         * @remarks C++: `void setEquilibriumPoint();` (bullet/src/BulletDynamics/ConstraintSolver/btGeneric6DofSpringConstraint.h:64)
         */
        setEquilibriumPoint(index: number): void;
        /** @remarks IDL: `void setEquilibriumPoint();`
         * @remarks C++: `void setEquilibriumPoint();` (bullet/src/BulletDynamics/ConstraintSolver/btGeneric6DofSpringConstraint.h:64)
         */
        setEquilibriumPoint(): void;
    }
    /** btSequentialImpulseConstraintSolver 是投影高斯-赛德尔（迭代 LCP）方法的快速 SIMD 实现。
     * @remarks IDL: `interface btSequentialImpulseConstraintSolver`
     * @remarks C++: `class btSequentialImpulseConstraintSolver` (bullet/src/BulletDynamics/ConstraintSolver/btSequentialImpulseConstraintSolver.h:31)
     */
    class btSequentialImpulseConstraintSolver {
        constructor();
    }
    /** btConeTwistConstraint 可用于模拟布娃娃关节（上臂、腿等）
     * @remarks IDL: `interface btConeTwistConstraint`
     * @remarks C++: `class btConeTwistConstraint` (bullet/src/BulletDynamics/ConstraintSolver/btConeTwistConstraint.h:62)
     */
    class btConeTwistConstraint extends btTypedConstraint {
        constructor(rbA: btRigidBody, rbB: btRigidBody, rbAFrame: btTransform, rbBFrame: btTransform);
        constructor(rbA: btRigidBody, rbAFrame: btTransform);
        /** @remarks IDL: `void setLimit(long limitIndex, float limitValue);`
         * @remarks C++: `void setLimit(int, btScalar);` (bullet/src/BulletDynamics/ConstraintSolver/btConeTwistConstraint.h:174)
         */
        setLimit(limitIndex: number, limitValue: number): void;
        /** @remarks IDL: `void setAngularOnly(boolean angularOnly);`
         * @remarks C++: `void setAngularOnly(bool);` (bullet/src/BulletDynamics/ConstraintSolver/btConeTwistConstraint.h:169)
         */
        setAngularOnly(angularOnly: boolean): void;
        /** @remarks IDL: `void setDamping(float damping);`
         * @remarks C++: `void setDamping(btScalar);` (bullet/src/BulletDynamics/ConstraintSolver/btConeTwistConstraint.h:260)
         */
        setDamping(damping: number): void;
        /** @remarks IDL: `void enableMotor(boolean b);`
         * @remarks C++: `void enableMotor(bool);` (bullet/src/BulletDynamics/ConstraintSolver/btConeTwistConstraint.h:262)
         */
        enableMotor(b: boolean): void;
        /** @remarks IDL: `void setMaxMotorImpulse(float maxMotorImpulse);`
         * @remarks C++: `void setMaxMotorImpulse(btScalar);` (bullet/src/BulletDynamics/ConstraintSolver/btConeTwistConstraint.h:263)
         */
        setMaxMotorImpulse(maxMotorImpulse: number): void;
        /** @remarks IDL: `void setMaxMotorImpulseNormalized(float maxMotorImpulse);`
         * @remarks C++: `void setMaxMotorImpulseNormalized(btScalar);` (bullet/src/BulletDynamics/ConstraintSolver/btConeTwistConstraint.h:264)
         */
        setMaxMotorImpulseNormalized(maxMotorImpulse: number): void;
        /** setMotorTarget：
         * q：bodyA 相对于 bodyB 的期望旋转。
         * 注意：若 q 违反关节限制，内部目标会被钳制，以避免冲突冲量（对稳定性非常不利）
         * 注意：不要忘记调用 enableMotor()
         * @remarks IDL: `void setMotorTarget([Const,Ref] btQuaternion q);`
         * @remarks C++: `void setMotorTarget(const btQuaternion &);` (bullet/src/BulletDynamics/ConstraintSolver/btConeTwistConstraint.h:273)
         */
        setMotorTarget(q: btQuaternion): void;
        /** 同上，但 q 是约束空间中 frameA 相对于 frameB 的期望旋转
         * @remarks IDL: `void setMotorTargetInConstraintSpace([Const,Ref] btQuaternion q);`
         * @remarks C++: `void setMotorTargetInConstraintSpace(const btQuaternion &);` (bullet/src/BulletDynamics/ConstraintSolver/btConeTwistConstraint.h:276)
         */
        setMotorTargetInConstraintSpace(q: btQuaternion): void;
    }
    /** 两个刚体之间的铰链约束，各自带有一个描述局部空间中轴位置的枢轴点
     * 轴定义了铰链轴的方向
     * @remarks IDL: `interface btHingeConstraint`
     * @remarks C++: `class btHingeConstraint` (bullet/src/BulletDynamics/ConstraintSolver/btHingeConstraint.h:50)
     */
    /**
     * 球面圆锥 + 定长长杆约束（自定义 Bullet 约束）：两球心球铰由长度为 length 的双边刚性杆连接，
     * 每侧可选球面圆锥硬限位（局部轴 + 半角，越界才产生单边冲量）。
     * @remarks IDL: `interface btSphericalConeRodConstraint`（inherits btTypedConstraint）
     * @remarks C++: `class btSphericalConeRodConstraint` (bullet/src/BulletDynamics/ConstraintSolver/btSphericalConeRodConstraint.h)
     */
    class btSphericalConeRodConstraint extends btTypedConstraint {
        constructor(rbA: btRigidBody, rbB: btRigidBody, pivotInA: btVector3, pivotInB: btVector3, length: number);
        setConeLimitA(enabled: boolean, axisLocal: btVector3, halfAngle: number): void;
        setConeLimitB(enabled: boolean, axisLocal: btVector3, halfAngle: number): void;
        getConeLimitAEnabled(): boolean;
        getConeLimitBEnabled(): boolean;
        setConeHardLimitEnabledA(enabled: boolean): void;
        setConeHardLimitEnabledB(enabled: boolean): void;
        getConeHardLimitEnabledA(): boolean;
        getConeHardLimitEnabledB(): boolean;
        setConeSoftCenteringEnabledA(enabled: boolean): void;
        setConeSoftCenteringEnabledB(enabled: boolean): void;
        getConeSoftCenteringEnabledA(): boolean;
        getConeSoftCenteringEnabledB(): boolean;
        getConeAxisA(): btVector3;
        getConeAxisB(): btVector3;
        getConeHalfAngleA(): number;
        getConeHalfAngleB(): number;
        getLength(): number;
        setLength(length: number): void;
        getPivotInA(): btVector3;
        getPivotInB(): btVector3;
        setPivotInA(pivot: btVector3): void;
        setPivotInB(pivot: btVector3): void;
        setLengthErpFactor(factor: number): void;
        getLengthErpFactor(): number;
        setLengthCfm(cfm: number): void;
        getLengthCfm(): number;
        setConeErpFactor(factor: number): void;
        getConeErpFactor(): number;
        setConeCfm(cfm: number): void;
        getConeCfm(): number;
        /** 摆动阻尼（1/s）：衰减两球心连线方向的相对切向速度；C++ 默认 3.0，传 <=0 关闭（NaN/负数归一为 0） */
        setSwingDamping(damping: number): void;
        /** 读取摆动阻尼（1/s） */
        getSwingDamping(): number;
        /** 归中刚度（1/s^2）：每个启用的球面圆锥侧各贡献一份，同时施加并叠加；C++ 默认 2.0，传 <=0 关闭 */
        setSwingCentering(centering: number): void;
        /** 读取归中刚度（1/s^2） */
        getSwingCentering(): number;
        getCurrentAngleA(): number;
        getCurrentAngleB(): number;
        getCurrentDistance(): number;
    }
    class btHingeConstraint extends btTypedConstraint {
        constructor(rbA: btRigidBody, rbB: btRigidBody, pivotInA: btVector3, pivotInB: btVector3, axisInA: btVector3, axisInB: btVector3, useReferenceFrameA?: boolean);
        constructor(rbA: btRigidBody, rbB: btRigidBody, rbAFrame: btTransform, rbBFrame: btTransform, useReferenceFrameA?: boolean);
        constructor(rbA: btRigidBody, rbAFrame: btTransform, useReferenceFrameA?: boolean);
        /** @remarks IDL: `float getHingeAngle();`
         * @remarks C++: `btScalar getHingeAngle();` (bullet/src/BulletDynamics/ConstraintSolver/btHingeConstraint.h:239)
         */
        getHingeAngle(): number;
        /** @remarks IDL: `void setLimit(float low, float high, float softness, float biasFactor, optional float relaxationFactor);`
         * @remarks C++: `void setLimit(btScalar, btScalar, btScalar, btScalar, btScalar);` (bullet/src/BulletDynamics/ConstraintSolver/btHingeConstraint.h:182)
         */
        setLimit(low: number, high: number, softness: number, biasFactor: number, relaxationFactor?: number): void;
        /** @remarks IDL: `void enableAngularMotor(boolean enableMotor, float targetVelocity, float maxMotorImpulse);`
         * @remarks C++: `void enableAngularMotor(bool, btScalar, btScalar);` (bullet/src/BulletDynamics/ConstraintSolver/btHingeConstraint.h:166)
         */
        enableAngularMotor(enableMotor: boolean, targetVelocity: number, maxMotorImpulse: number): void;
        /** @remarks IDL: `void setAngularOnly(boolean angularOnly);`
         * @remarks C++: `void setAngularOnly(bool);` (bullet/src/BulletDynamics/ConstraintSolver/btHingeConstraint.h:161)
         */
        setAngularOnly(angularOnly: boolean): void;
        /** 额外的马达 API，包括设置目标旋转（而非角速度）的能力
         * 注意：setMotorTarget 底层设置的是角速度，因此必须每个 tick 调用它以
         * 保持给定的角度目标。
         * @remarks IDL: `void enableMotor(boolean enableMotor);`
         * @remarks C++: `void enableMotor(bool);` (bullet/src/BulletDynamics/ConstraintSolver/btHingeConstraint.h:176)
         */
        enableMotor(enableMotor: boolean): void;
        /** @remarks IDL: `void setMaxMotorImpulse(float maxMotorImpulse);`
         * @remarks C++: `void setMaxMotorImpulse(btScalar);` (bullet/src/BulletDynamics/ConstraintSolver/btHingeConstraint.h:177)
         */
        setMaxMotorImpulse(maxMotorImpulse: number): void;
        /** @remarks IDL: `void setMotorTarget(float targetAngle, float dt);`
         * @remarks C++: `void setMotorTarget(const btQuaternion &, btScalar);` (bullet/src/BulletDynamics/ConstraintSolver/btHingeConstraint.h:178)
         */
        setMotorTarget(targetAngle: number, dt: number): void;
    }
    /** TypedConstraint 是 Bullet 约束和车辆的基类
     * @remarks IDL: `interface btSliderConstraint`
     * @remarks C++: `class btSliderConstraint` (bullet/src/BulletDynamics/ConstraintSolver/btSliderConstraint.h:69)
     */
    class btSliderConstraint extends btTypedConstraint {
        constructor(rbA: btRigidBody, rbB: btRigidBody, frameInA: btTransform, frameInB: btTransform, useLinearReferenceFrameA: boolean);
        constructor(rbB: btRigidBody, frameInB: btTransform, useLinearReferenceFrameA: boolean);
        /** @remarks IDL: `float getLinearPos();`
         * @remarks C++: `btScalar getLinearPos() const;` (bullet/src/BulletDynamics/ConstraintSolver/btSliderConstraint.h:248)
         */
        getLinearPos(): number;
        /** @remarks IDL: `float getAngularPos();`
         * @remarks C++: `btScalar getAngularPos() const;` (bullet/src/BulletDynamics/ConstraintSolver/btSliderConstraint.h:249)
         */
        getAngularPos(): number;
        /** @remarks IDL: `void setLowerLinLimit(float lowerLimit);`
         * @remarks C++: `void setLowerLinLimit(btScalar);` (bullet/src/BulletDynamics/ConstraintSolver/btSliderConstraint.h:191)
         */
        setLowerLinLimit(lowerLimit: number): void;
        /** @remarks IDL: `void setUpperLinLimit(float upperLimit);`
         * @remarks C++: `void setUpperLinLimit(btScalar);` (bullet/src/BulletDynamics/ConstraintSolver/btSliderConstraint.h:193)
         */
        setUpperLinLimit(upperLimit: number): void;
        /** @remarks IDL: `void setLowerAngLimit(float lowerAngLimit);`
         * @remarks C++: `void setLowerAngLimit(btScalar);` (bullet/src/BulletDynamics/ConstraintSolver/btSliderConstraint.h:195)
         */
        setLowerAngLimit(lowerAngLimit: number): void;
        /** @remarks IDL: `void setUpperAngLimit(float upperAngLimit);`
         * @remarks C++: `void setUpperAngLimit(btScalar);` (bullet/src/BulletDynamics/ConstraintSolver/btSliderConstraint.h:197)
         */
        setUpperAngLimit(upperAngLimit: number): void;
        /** @remarks IDL: `void setPoweredLinMotor(boolean onOff);`
         * @remarks C++: `void setPoweredLinMotor(bool);` (bullet/src/BulletDynamics/ConstraintSolver/btSliderConstraint.h:235)
         */
        setPoweredLinMotor(onOff: boolean): void;
        /** @remarks IDL: `void setMaxLinMotorForce(float maxLinMotorForce);`
         * @remarks C++: `void setMaxLinMotorForce(btScalar);` (bullet/src/BulletDynamics/ConstraintSolver/btSliderConstraint.h:239)
         */
        setMaxLinMotorForce(maxLinMotorForce: number): void;
        /** @remarks IDL: `void setTargetLinMotorVelocity(float targetLinMotorVelocity);`
         * @remarks C++: `void setTargetLinMotorVelocity(btScalar);` (bullet/src/BulletDynamics/ConstraintSolver/btSliderConstraint.h:237)
         */
        setTargetLinMotorVelocity(targetLinMotorVelocity: number): void;
    }
    class btFixedConstraint extends btTypedConstraint {
        constructor(rbA: btRigidBody, rbB: btRigidBody, frameInA: btTransform, frameInB: btTransform);
    }
    class btConstraintSolver {
    }
    /** @remarks IDL: `interface btDispatcherInfo`
     * @remarks C++: `class btDispatcherInfo` (bullet/src/BulletCollision/BroadphaseCollision/btDispatcher.h:30)
     */
    class btDispatcherInfo {
        get_m_timeStep(): number;
        set_m_timeStep(m_timeStep: number): void;
        /** @remarks IDL: `attribute float m_timeStep;`
         * @remarks C++: `btScalar m_timeStep;` (bullet/src/BulletCollision/BroadphaseCollision/btDispatcher.h:53)
         */
        m_timeStep: number;
        get_m_stepCount(): number;
        set_m_stepCount(m_stepCount: number): void;
        /** @remarks IDL: `attribute long m_stepCount;`
         * @remarks C++: `int m_stepCount;` (bullet/src/BulletCollision/BroadphaseCollision/btDispatcher.h:54)
         */
        m_stepCount: number;
        get_m_dispatchFunc(): number;
        set_m_dispatchFunc(m_dispatchFunc: number): void;
        /** @remarks IDL: `attribute long m_dispatchFunc;`
         * @remarks C++: `int m_dispatchFunc;` (bullet/src/BulletCollision/BroadphaseCollision/btDispatcher.h:55)
         */
        m_dispatchFunc: number;
        get_m_timeOfImpact(): number;
        set_m_timeOfImpact(m_timeOfImpact: number): void;
        /** @remarks IDL: `attribute float m_timeOfImpact;`
         * @remarks C++: `btScalar m_timeOfImpact;` (bullet/src/BulletCollision/BroadphaseCollision/btDispatcher.h:56)
         */
        m_timeOfImpact: number;
        get_m_useContinuous(): boolean;
        set_m_useContinuous(m_useContinuous: boolean): void;
        /** @remarks IDL: `attribute boolean m_useContinuous;`
         * @remarks C++: `bool m_useContinuous;` (bullet/src/BulletCollision/BroadphaseCollision/btDispatcher.h:57)
         */
        m_useContinuous: boolean;
        get_m_enableSatConvex(): boolean;
        set_m_enableSatConvex(m_enableSatConvex: boolean): void;
        /** @remarks IDL: `attribute boolean m_enableSatConvex;`
         * @remarks C++: `bool m_enableSatConvex;` (bullet/src/BulletCollision/BroadphaseCollision/btDispatcher.h:59)
         */
        m_enableSatConvex: boolean;
        get_m_enableSPU(): boolean;
        set_m_enableSPU(m_enableSPU: boolean): void;
        /** @remarks IDL: `attribute boolean m_enableSPU;`
         * @remarks C++: `bool m_enableSPU;` (bullet/src/BulletCollision/BroadphaseCollision/btDispatcher.h:60)
         */
        m_enableSPU: boolean;
        get_m_useEpa(): boolean;
        set_m_useEpa(m_useEpa: boolean): void;
        /** @remarks IDL: `attribute boolean m_useEpa;`
         * @remarks C++: `bool m_useEpa;` (bullet/src/BulletCollision/BroadphaseCollision/btDispatcher.h:61)
         */
        m_useEpa: boolean;
        get_m_allowedCcdPenetration(): number;
        set_m_allowedCcdPenetration(m_allowedCcdPenetration: number): void;
        /** @remarks IDL: `attribute float m_allowedCcdPenetration;`
         * @remarks C++: `btScalar m_allowedCcdPenetration;` (bullet/src/BulletCollision/BroadphaseCollision/btDispatcher.h:62)
         */
        m_allowedCcdPenetration: number;
        get_m_useConvexConservativeDistanceUtil(): boolean;
        set_m_useConvexConservativeDistanceUtil(m_useConvexConservativeDistanceUtil: boolean): void;
        /** @remarks IDL: `attribute boolean m_useConvexConservativeDistanceUtil;`
         * @remarks C++: `bool m_useConvexConservativeDistanceUtil;` (bullet/src/BulletCollision/BroadphaseCollision/btDispatcher.h:63)
         */
        m_useConvexConservativeDistanceUtil: boolean;
        get_m_convexConservativeDistanceThreshold(): number;
        set_m_convexConservativeDistanceThreshold(m_convexConservativeDistanceThreshold: number): void;
        /** @remarks IDL: `attribute float m_convexConservativeDistanceThreshold;`
         * @remarks C++: `btScalar m_convexConservativeDistanceThreshold;` (bullet/src/BulletCollision/BroadphaseCollision/btDispatcher.h:64)
         */
        m_convexConservativeDistanceThreshold: number;
    }
    /** CollisionWorld 是碰撞检测的接口和容器
     * @remarks IDL: `interface btCollisionWorld`
     * @remarks C++: `class btCollisionWorld` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:88)
     */
    class btCollisionWorld {
        /** @remarks IDL: `btDispatcher getDispatcher();`
         * @remarks C++: `btDispatcher * getDispatcher();` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:138)
         */
        getDispatcher(): btDispatcher;
        /** rayTest 对 btCollisionWorld 中的所有对象执行射线检测，并调用 resultCallback
         * 这允许多种查询：首次命中、全部命中、任意命中，取决于回调返回的值。
         * @remarks IDL: `void rayTest([Const, Ref] btVector3 rayFromWorld, [Const, Ref] btVector3 rayToWorld, [Ref] RayResultCallback resultCallback);`
         * @remarks C++: `void rayTest(const btVector3 &, const btVector3 &, RayResultCallback &) const;` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:445)
         */
        rayTest(rayFromWorld: btVector3, rayToWorld: btVector3, resultCallback: RayResultCallback): void;
        /** @remarks IDL: `btOverlappingPairCache getPairCache();`
         * @remarks C++: `btOverlappingPairCache * getPairCache();` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:132)
         */
        getPairCache(): btOverlappingPairCache;
        /** @remarks IDL: `btDispatcherInfo getDispatchInfo();`
         * @remarks C++: `btDispatcherInfo & getDispatchInfo();` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:501)
         */
        getDispatchInfo(): btDispatcherInfo;
        /** @remarks IDL: `void addCollisionObject(btCollisionObject collisionObject, optional short collisionFilterGroup, optional short collisionFilterMask);`
         * @remarks C++: `void addCollisionObject(btCollisionObject *, short, short);` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:484)
         */
        addCollisionObject(collisionObject: btCollisionObject, collisionFilterGroup?: number, collisionFilterMask?: number): void;
        /** @remarks IDL: `void removeCollisionObject(btCollisionObject collisionObject);`
         * @remarks C++: `void removeCollisionObject(btCollisionObject *);` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:497)
         */
        removeCollisionObject(collisionObject: btCollisionObject): void;
        /** @remarks IDL: `btBroadphaseInterface getBroadphase ();`
         * @remarks C++: `const btBroadphaseInterface * getBroadphase() const;` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:122)
         */
        getBroadphase(): btBroadphaseInterface;
        /** convexTest 对 btCollisionWorld 中的所有对象执行扫掠凸体投射，并调用 resultCallback
         * 这允许多种查询：首次命中、全部命中、任意命中，取决于回调返回的值。
         * @remarks IDL: `void convexSweepTest([Const] btConvexShape castShape, [Const, Ref] btTransform from, [Const, Ref] btTransform to, [Ref] ConvexResultCallback resultCallback, float allowedCcdPenetration);`
         * @remarks C++: `void convexSweepTest(const btConvexShape *, const btTransform &, const btTransform &, ConvexResultCallback &, btScalar) const;` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:449)
         */
        convexSweepTest(castShape: btConvexShape, from: btTransform, to: btTransform, resultCallback: ConvexResultCallback, allowedCcdPenetration: number): void;
        /** contactTest 在两个碰撞对象之间执行离散碰撞测试，若检测到重叠则调用 resultCallback。
         * 它报告一个或多个接触点（包括穿透最深的接触点）
         * @remarks IDL: `void contactPairTest(btCollisionObject colObjA, btCollisionObject colObjB, [Ref] ContactResultCallback resultCallback);`
         * @remarks C++: `void contactPairTest(btCollisionObject *, btCollisionObject *, ContactResultCallback &);` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:457)
         */
        contactPairTest(colObjA: btCollisionObject, colObjB: btCollisionObject, resultCallback: ContactResultCallback): void;
        /** contactTest 在 colObj 与 btCollisionWorld 中的所有对象之间执行离散碰撞测试，并调用 resultCallback。
         * 它为每个重叠对象报告一个或多个接触点（包括穿透最深的接触点）
         * @remarks IDL: `void contactTest(btCollisionObject colObj, [Ref] ContactResultCallback resultCallback);`
         * @remarks C++: `void contactTest(btCollisionObject *, ContactResultCallback &);` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:453)
         */
        contactTest(colObj: btCollisionObject, resultCallback: ContactResultCallback): void;
        /** @remarks IDL: `void updateSingleAabb(btCollisionObject colObj);`
         * @remarks C++: `void updateSingleAabb(btCollisionObject *);` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:148)
         */
        updateSingleAabb(colObj: btCollisionObject): void;
        /** @remarks IDL: `void setDebugDrawer(btIDebugDraw debugDrawer);`
         * @remarks C++: `void setDebugDrawer(btIDebugDraw *);` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:157)
         */
        setDebugDrawer(debugDrawer: btIDebugDraw | DebugDrawer | null): void;
        /** @remarks IDL: `btIDebugDraw getDebugDrawer();`
         * @remarks C++: `btIDebugDraw * getDebugDrawer();` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:162)
         */
        getDebugDrawer(): btIDebugDraw;
        /** @remarks IDL: `void debugDrawWorld();`
         * @remarks C++: `void debugDrawWorld();` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:167)
         */
        debugDrawWorld(): void;
        /** @remarks IDL: `void debugDrawObject([Const, Ref] btTransform worldTransform, [Const] btCollisionShape shape, [Const, Ref] btVector3 color);`
         * @remarks C++: `void debugDrawObject(const btTransform &, const btCollisionShape *, const btVector3 &);` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:169)
         */
        debugDrawObject(worldTransform: btTransform, shape: btCollisionShape, color: btVector3): void;
        /** @remarks IDL: `long getNumCollisionObjects();`
         * @remarks C++: `int getNumCollisionObjects() const;` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:438)
         */
        getNumCollisionObjects(): number;
        /** @remarks IDL: `btCollisionObjectArray getCollisionObjectArray();`
         * @remarks C++: `btCollisionObjectArray & getCollisionObjectArray();` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:486)
         */
        getCollisionObjectArray(): btCollisionObjectArray;
        /** @remarks IDL: `void updateAabbs();`
         * @remarks C++: `void updateAabbs();` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:150)
         */
        updateAabbs(): void;
        /** computeOverlappingPairs 通常已由 performDiscreteCollisionDetection（或 stepSimulation）调用
         * 如果执行射线检测而不进行碰撞检测/仿真，它可能很有用
         * @remarks IDL: `void computeOverlappingPairs();`
         * @remarks C++: `void computeOverlappingPairs();` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:154)
         */
        computeOverlappingPairs(): void;
        /** @remarks IDL: `void setBroadphase(btBroadphaseInterface pairCache);`
         * @remarks C++: `void setBroadphase(btBroadphaseInterface *);` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:117)
         */
        setBroadphase(pairCache: btBroadphaseInterface): void;
    }
    /** @remarks IDL: `interface btContactSolverInfo`
     * @remarks C++: `class btContactSolverInfo` (bullet/src/BulletDynamics/ConstraintSolver/btContactSolverInfo.h:65)
     */
    class btContactSolverInfo {
        get_m_splitImpulse(): boolean;
        set_m_splitImpulse(m_splitImpulse: boolean): void;
        /** @remarks IDL: `attribute boolean m_splitImpulse;`
         * @remarks C++: `int m_splitImpulse;` (bullet/src/BulletDynamics/ConstraintSolver/btContactSolverInfo.h:50)
         */
        m_splitImpulse: boolean;
        get_m_splitImpulsePenetrationThreshold(): number;
        set_m_splitImpulsePenetrationThreshold(m_splitImpulsePenetrationThreshold: number): void;
        /** @remarks IDL: `attribute long m_splitImpulsePenetrationThreshold;`
         * @remarks C++: `btScalar m_splitImpulsePenetrationThreshold;` (bullet/src/BulletDynamics/ConstraintSolver/btContactSolverInfo.h:51)
         */
        m_splitImpulsePenetrationThreshold: number;
        get_m_numIterations(): number;
        set_m_numIterations(m_numIterations: number): void;
        /** @remarks IDL: `attribute long m_numIterations;`
         * @remarks C++: `int m_numIterations;` (bullet/src/BulletDynamics/ConstraintSolver/btContactSolverInfo.h:44)
         */
        m_numIterations: number;
    }
    /** btDynamicsWorld 是多种动力学实现（basic、discrete、parallel、continuous 等）的接口类。
     * @remarks IDL: `interface btDynamicsWorld`
     * @remarks C++: `class btDynamicsWorld` (bullet/src/BulletDynamics/Dynamics/btDynamicsWorld.h:25)
     */
    class btDynamicsWorld extends btCollisionWorld {
        /** @remarks IDL: `void addAction(btActionInterface action);`
         */
        addAction(action: btActionInterface): void;
        /** @remarks IDL: `void removeAction(btActionInterface action);`
         */
        removeAction(action: btActionInterface): void;
        /** @remarks IDL: `btContactSolverInfo getSolverInfo();`
         */
        getSolverInfo(): btContactSolverInfo;
        /** @remarks IDL: `void setInternalTickCallback(VoidPtr cb, optional VoidPtr worldUserInfo, optional boolean isPreTick);`
         */
        setInternalTickCallback(cb: unknown, worldUserInfo?: unknown, isPreTick?: boolean): void;
    }
    /** btDiscreteDynamicsWorld 提供离散刚体仿真
     * 这些类取代了已废弃的 CcdPhysicsEnvironment/CcdPhysicsController
     * @remarks IDL: `interface btDiscreteDynamicsWorld`
     * @remarks C++: `class btDiscreteDynamicsWorld` (bullet/src/BulletDynamics/Dynamics/btDiscreteDynamicsWorld.h:37)
     */
    class btDiscreteDynamicsWorld extends btDynamicsWorld {
        constructor(dispatcher: btDispatcher, pairCache: btBroadphaseInterface, constraintSolver: btConstraintSolver, collisionConfiguration: btCollisionConfiguration);
        /** @remarks IDL: `void setGravity([Ref] btVector3 gravity);`
         * @remarks C++: `void setGravity(const btVector3 &);` (bullet/src/BulletDynamics/Dynamics/btDiscreteDynamicsWorld.h:138)
         */
        setGravity(gravity: btVector3): void;
        /** @remarks IDL: `btVector3 getGravity();`
         * @remarks C++: `btVector3 getGravity() const;` (bullet/src/BulletDynamics/Dynamics/btDiscreteDynamicsWorld.h:140)
         */
        getGravity(): btVector3;
        /** @remarks IDL: `void addRigidBody(btRigidBody body, short group, short mask);`
         * @remarks C++: `void addRigidBody(btRigidBody *, short, short);` (bullet/src/BulletDynamics/Dynamics/btDiscreteDynamicsWorld.h:146)
         */
        addRigidBody(body: btRigidBody): void;
        /** @remarks IDL: `void addRigidBody(btRigidBody body, short group, short mask);`
         * @remarks C++: `void addRigidBody(btRigidBody *, short, short);` (bullet/src/BulletDynamics/Dynamics/btDiscreteDynamicsWorld.h:146)
         */
        addRigidBody(body: btRigidBody, group: number, mask: number): void;
        /** @remarks IDL: `void removeRigidBody(btRigidBody body);`
         * @remarks C++: `void removeRigidBody(btRigidBody *);` (bullet/src/BulletDynamics/Dynamics/btDiscreteDynamicsWorld.h:148)
         */
        removeRigidBody(body: btRigidBody): void;
        /** @remarks IDL: `void addConstraint(btTypedConstraint constraint, optional boolean disableCollisionsBetweenLinkedBodies);`
         * @remarks C++: `void addConstraint(btTypedConstraint *, bool);` (bullet/src/BulletDynamics/Dynamics/btDiscreteDynamicsWorld.h:115)
         */
        addConstraint(constraint: btTypedConstraint, disableCollisionsBetweenLinkedBodies?: boolean): void;
        /** @remarks IDL: `void removeConstraint(btTypedConstraint constraint);`
         * @remarks C++: `void removeConstraint(btTypedConstraint *);` (bullet/src/BulletDynamics/Dynamics/btDiscreteDynamicsWorld.h:117)
         */
        removeConstraint(constraint: btTypedConstraint): void;
        /** @remarks IDL: `long getNumConstraints();`
         * @remarks C++: `int getNumConstraints() const;` (bullet/src/BulletDynamics/Dynamics/btDiscreteDynamicsWorld.h:162)
         */
        getNumConstraints(): number;
        /** @remarks IDL: `btTypedConstraint getConstraint(long index);`
         * @remarks C++: `btTypedConstraint * getConstraint(int);` (bullet/src/BulletDynamics/Dynamics/btDiscreteDynamicsWorld.h:164)
         */
        getConstraint(index: number): btTypedConstraint;
        /** @remarks IDL: `btCollisionWorld getCollisionWorld();`
         * @remarks C++: `btCollisionWorld * getCollisionWorld();` (bullet/src/BulletDynamics/Dynamics/btDiscreteDynamicsWorld.h:133)
         */
        getCollisionWorld(): btCollisionWorld;
        /** 应用重力，每个时间步调用一次
         * @remarks IDL: `void applyGravity();`
         * @remarks C++: `void applyGravity();` (bullet/src/BulletDynamics/Dynamics/btDiscreteDynamicsWorld.h:178)
         */
        applyGravity(): void;
        /** 每个刚体上的力会随重力一起累加。每个时间步后清除。
         * @remarks IDL: `void clearForces();`
         * @remarks C++: `void clearForces();` (bullet/src/BulletDynamics/Dynamics/btDiscreteDynamicsWorld.h:175)
         */
        clearForces(): void;
        /** @remarks IDL: `void setNumTasks(long numTasks);`
         * @remarks C++: `void setNumTasks(int);` (bullet/src/BulletDynamics/Dynamics/btDiscreteDynamicsWorld.h:180)
         */
        setNumTasks(numTasks: number): void;
        /** @remarks IDL: `void synchronizeMotionStates();`
         * @remarks C++: `void synchronizeMotionStates();` (bullet/src/BulletDynamics/Dynamics/btDiscreteDynamicsWorld.h:110)
         */
        synchronizeMotionStates(): void;
        /** @remarks IDL: `void setSynchronizeAllMotionStates(boolean synchronizeAll);`
         * @remarks C++: `void setSynchronizeAllMotionStates(bool);` (bullet/src/BulletDynamics/Dynamics/btDiscreteDynamicsWorld.h:200)
         */
        setSynchronizeAllMotionStates(synchronizeAll: boolean): void;
        /** @remarks IDL: `boolean getSynchronizeAllMotionStates();`
         * @remarks C++: `bool getSynchronizeAllMotionStates() const;` (bullet/src/BulletDynamics/Dynamics/btDiscreteDynamicsWorld.h:204)
         */
        getSynchronizeAllMotionStates(): boolean;
        /** @remarks IDL: `boolean getLatencyMotionStateInterpolation();`
         * @remarks C++: `bool getLatencyMotionStateInterpolation() const;` (bullet/src/BulletDynamics/Dynamics/btDiscreteDynamicsWorld.h:228)
         */
        getLatencyMotionStateInterpolation(): boolean;
        /** 已废弃，请改用 addAction
         * @remarks IDL: `void addVehicle(btRaycastVehicle vehicle);`
         * @remarks C++: `void addVehicle(btActionInterface *);` (bullet/src/BulletDynamics/Dynamics/btDiscreteDynamicsWorld.h:192)
         */
        addVehicle(vehicle: btRaycastVehicle): void;
        /** 已废弃，请改用 removeAction
         * @remarks IDL: `void removeVehicle(btRaycastVehicle vehicle);`
         * @remarks C++: `void removeVehicle(btActionInterface *);` (bullet/src/BulletDynamics/Dynamics/btDiscreteDynamicsWorld.h:194)
         */
        removeVehicle(vehicle: btRaycastVehicle): void;
        /** 已废弃，请改用 updateActions
         * @remarks IDL: `void updateVehicles(float timeStep);`
         * @remarks C++: `void updateVehicles(btScalar);` (bullet/src/BulletDynamics/Dynamics/btDiscreteDynamicsWorld.h:186)
         */
        updateVehicles(timeStep: number): void;
        /** 如果 maxSubSteps > 0，将在 fixedTimeStep 之间插值运动
         * @remarks IDL: `long stepSimulation(float timeStep, optional long maxSubSteps, optional float fixedTimeStep);`
         * @remarks C++: `int stepSimulation(btScalar, int, btScalar);` (bullet/src/BulletDynamics/Dynamics/btDiscreteDynamicsWorld.h:107)
         */
        stepSimulation(timeStep: number, maxSubSteps?: number, fixedTimeStep?: number): number;
        /** XXX EMSCRIPTEN：接触回调支持
         * @remarks IDL: `void setContactAddedCallback(long funcpointer);`
         * @remarks C++: `void setContactAddedCallback(unsigned long);` (bullet/src/BulletDynamics/Dynamics/btDiscreteDynamicsWorld.h:234)
         */
        setContactAddedCallback(funcpointer: number): void;
        /** @remarks IDL: `void setContactProcessedCallback(long funcpointer);`
         * @remarks C++: `void setContactProcessedCallback(unsigned long);` (bullet/src/BulletDynamics/Dynamics/btDiscreteDynamicsWorld.h:237)
         */
        setContactProcessedCallback(funcpointer: number): void;
        /** @remarks IDL: `void setContactDestroyedCallback(long funcpointer);`
         * @remarks C++: `void setContactDestroyedCallback(unsigned long);` (bullet/src/BulletDynamics/Dynamics/btDiscreteDynamicsWorld.h:240)
         */
        setContactDestroyedCallback(funcpointer: number): void;
    }
    /** @remarks IDL: `interface btVehicleTuning`
     * @remarks C++: `class btVehicleTuning` (bullet/src/BulletDynamics/Vehicle/btRaycastVehicle.h:22)
     */
    class btVehicleTuning {
        constructor();
        get_m_suspensionStiffness(): number;
        set_m_suspensionStiffness(m_suspensionStiffness: number): void;
        /** @remarks IDL: `attribute float m_suspensionStiffness;`
         */
        m_suspensionStiffness: number;
        get_m_suspensionCompression(): number;
        set_m_suspensionCompression(m_suspensionCompression: number): void;
        /** @remarks IDL: `attribute float m_suspensionCompression;`
         */
        m_suspensionCompression: number;
        get_m_suspensionDamping(): number;
        set_m_suspensionDamping(m_suspensionDamping: number): void;
        /** @remarks IDL: `attribute float m_suspensionDamping;`
         */
        m_suspensionDamping: number;
        get_m_maxSuspensionTravelCm(): number;
        set_m_maxSuspensionTravelCm(m_maxSuspensionTravelCm: number): void;
        /** @remarks IDL: `attribute float m_maxSuspensionTravelCm;`
         */
        m_maxSuspensionTravelCm: number;
        get_m_frictionSlip(): number;
        set_m_frictionSlip(m_frictionSlip: number): void;
        /** @remarks IDL: `attribute float m_frictionSlip;`
         */
        m_frictionSlip: number;
        get_m_maxSuspensionForce(): number;
        set_m_maxSuspensionForce(m_maxSuspensionForce: number): void;
        /** @remarks IDL: `attribute float m_maxSuspensionForce;`
         */
        m_maxSuspensionForce: number;
    }
    /** @remarks IDL: `interface btVehicleRaycasterResult`
     * @remarks C++: `class btVehicleRaycasterResult` (bullet/src/BulletDynamics/Vehicle/btVehicleRaycaster.h:22)
     */
    class btVehicleRaycasterResult {
        get_m_hitPointInWorld(): btVector3;
        set_m_hitPointInWorld(m_hitPointInWorld: btVector3): void;
        /** @remarks IDL: `attribute btVector3 m_hitPointInWorld;`
         * @remarks C++: `btVector3 m_hitPointInWorld;` (bullet/src/BulletDynamics/Vehicle/btVehicleRaycaster.h:25)
         */
        m_hitPointInWorld: btVector3;
        get_m_hitNormalInWorld(): btVector3;
        set_m_hitNormalInWorld(m_hitNormalInWorld: btVector3): void;
        /** @remarks IDL: `attribute btVector3 m_hitNormalInWorld;`
         * @remarks C++: `btVector3 m_hitNormalInWorld;` (bullet/src/BulletDynamics/Vehicle/btVehicleRaycaster.h:26)
         */
        m_hitNormalInWorld: btVector3;
        get_m_distFraction(): number;
        set_m_distFraction(m_distFraction: number): void;
        /** @remarks IDL: `attribute float m_distFraction;`
         * @remarks C++: `btScalar m_distFraction;` (bullet/src/BulletDynamics/Vehicle/btVehicleRaycaster.h:27)
         */
        m_distFraction: number;
    }
    /** btVehicleRaycaster 提供车辆仿真与射线检测之间的接口
     * @remarks IDL: `interface btVehicleRaycaster`
     * @remarks C++: `class btVehicleRaycaster` (bullet/src/BulletDynamics/Vehicle/btVehicleRaycaster.h:17)
     */
    class btVehicleRaycaster {
        /** @remarks IDL: `void castRay ([Const, Ref] btVector3 from, [Const, Ref] btVector3 to, [Ref] btVehicleRaycasterResult result);`
         * @remarks C++: `void * castRay(const btVector3 &, const btVector3 &, btVehicleRaycasterResult &);` (bullet/src/BulletDynamics/Vehicle/btVehicleRaycaster.h:30)
         */
        castRay(from: btVector3, to: btVector3, result: btVehicleRaycasterResult): void;
    }
    class btDefaultVehicleRaycaster extends btVehicleRaycaster {
        constructor(world: btDynamicsWorld);
    }
    /** @remarks IDL: `interface RaycastInfo`
     * @remarks C++: `class RaycastInfo` (bullet/src/BulletDynamics/Vehicle/btWheelInfo.h:40)
     */
    class RaycastInfo {
        get_m_contactNormalWS(): btVector3;
        set_m_contactNormalWS(m_contactNormalWS: btVector3): void;
        /** 接触法线
         * @remarks IDL: `attribute btVector3 m_contactNormalWS;`
         * @remarks C++: `btVector3 m_contactNormalWS;` (bullet/src/BulletDynamics/Vehicle/btWheelInfo.h:43)
         */
        m_contactNormalWS: btVector3;
        get_m_contactPointWS(): btVector3;
        set_m_contactPointWS(m_contactPointWS: btVector3): void;
        /** 射线命中点
         * @remarks IDL: `attribute btVector3 m_contactPointWS;`
         * @remarks C++: `btVector3 m_contactPointWS;` (bullet/src/BulletDynamics/Vehicle/btWheelInfo.h:44)
         */
        m_contactPointWS: btVector3;
        get_m_suspensionLength(): number;
        set_m_suspensionLength(m_suspensionLength: number): void;
        /** @remarks IDL: `attribute float m_suspensionLength;`
         * @remarks C++: `btScalar m_suspensionLength;` (bullet/src/BulletDynamics/Vehicle/btWheelInfo.h:45)
         */
        m_suspensionLength: number;
        get_m_hardPointWS(): btVector3;
        set_m_hardPointWS(m_hardPointWS: btVector3): void;
        /** 射线起点
         * @remarks IDL: `attribute btVector3 m_hardPointWS;`
         * @remarks C++: `btVector3 m_hardPointWS;` (bullet/src/BulletDynamics/Vehicle/btWheelInfo.h:46)
         */
        m_hardPointWS: btVector3;
        get_m_wheelDirectionWS(): btVector3;
        set_m_wheelDirectionWS(m_wheelDirectionWS: btVector3): void;
        /** 世界空间中的方向
         * @remarks IDL: `attribute btVector3 m_wheelDirectionWS;`
         * @remarks C++: `btVector3 m_wheelDirectionWS;` (bullet/src/BulletDynamics/Vehicle/btWheelInfo.h:47)
         */
        m_wheelDirectionWS: btVector3;
        get_m_wheelAxleWS(): btVector3;
        set_m_wheelAxleWS(m_wheelAxleWS: btVector3): void;
        /** 世界空间中的车轴
         * @remarks IDL: `attribute btVector3 m_wheelAxleWS;`
         * @remarks C++: `btVector3 m_wheelAxleWS;` (bullet/src/BulletDynamics/Vehicle/btWheelInfo.h:48)
         */
        m_wheelAxleWS: btVector3;
        get_m_isInContact(): boolean;
        set_m_isInContact(m_isInContact: boolean): void;
        /** @remarks IDL: `attribute boolean m_isInContact;`
         * @remarks C++: `bool m_isInContact;` (bullet/src/BulletDynamics/Vehicle/btWheelInfo.h:49)
         */
        m_isInContact: boolean;
        get_m_groundObject(): unknown;
        set_m_groundObject(m_groundObject: unknown): void;
        /** 可以是通用的 void* 指针
         * @remarks IDL: `attribute 任意 m_groundObject;`
         * @remarks C++: `void * m_groundObject;` (bullet/src/BulletDynamics/Vehicle/btWheelInfo.h:50)
         */
        m_groundObject: unknown;
    }
    /** @remarks IDL: `interface btWheelInfoConstructionInfo`
     * @remarks C++: `class btWheelInfoConstructionInfo` (bullet/src/BulletDynamics/Vehicle/btWheelInfo.h:19)
     */
    class btWheelInfoConstructionInfo {
        get_m_chassisConnectionCS(): btVector3;
        set_m_chassisConnectionCS(m_chassisConnectionCS: btVector3): void;
        /** @remarks IDL: `attribute btVector3 m_chassisConnectionCS;`
         * @remarks C++: `btVector3 m_chassisConnectionCS;` (bullet/src/BulletDynamics/Vehicle/btWheelInfo.h:21)
         */
        m_chassisConnectionCS: btVector3;
        get_m_wheelDirectionCS(): btVector3;
        set_m_wheelDirectionCS(m_wheelDirectionCS: btVector3): void;
        /** @remarks IDL: `attribute btVector3 m_wheelDirectionCS;`
         * @remarks C++: `btVector3 m_wheelDirectionCS;` (bullet/src/BulletDynamics/Vehicle/btWheelInfo.h:22)
         */
        m_wheelDirectionCS: btVector3;
        get_m_wheelAxleCS(): btVector3;
        set_m_wheelAxleCS(m_wheelAxleCS: btVector3): void;
        /** @remarks IDL: `attribute btVector3 m_wheelAxleCS;`
         * @remarks C++: `btVector3 m_wheelAxleCS;` (bullet/src/BulletDynamics/Vehicle/btWheelInfo.h:23)
         */
        m_wheelAxleCS: btVector3;
        get_m_suspensionRestLength(): number;
        set_m_suspensionRestLength(m_suspensionRestLength: number): void;
        /** @remarks IDL: `attribute float m_suspensionRestLength;`
         * @remarks C++: `btScalar m_suspensionRestLength;` (bullet/src/BulletDynamics/Vehicle/btWheelInfo.h:24)
         */
        m_suspensionRestLength: number;
        get_m_maxSuspensionTravelCm(): number;
        set_m_maxSuspensionTravelCm(m_maxSuspensionTravelCm: number): void;
        /** @remarks IDL: `attribute float m_maxSuspensionTravelCm;`
         * @remarks C++: `btScalar m_maxSuspensionTravelCm;` (bullet/src/BulletDynamics/Vehicle/btWheelInfo.h:25)
         */
        m_maxSuspensionTravelCm: number;
        get_m_wheelRadius(): number;
        set_m_wheelRadius(m_wheelRadius: number): void;
        /** @remarks IDL: `attribute float m_wheelRadius;`
         * @remarks C++: `btScalar m_wheelRadius;` (bullet/src/BulletDynamics/Vehicle/btWheelInfo.h:26)
         */
        m_wheelRadius: number;
        get_m_suspensionStiffness(): number;
        set_m_suspensionStiffness(m_suspensionStiffness: number): void;
        /** @remarks IDL: `attribute float m_suspensionStiffness;`
         * @remarks C++: `btScalar m_suspensionStiffness;` (bullet/src/BulletDynamics/Vehicle/btWheelInfo.h:28)
         */
        m_suspensionStiffness: number;
        get_m_wheelsDampingCompression(): number;
        set_m_wheelsDampingCompression(m_wheelsDampingCompression: number): void;
        /** @remarks IDL: `attribute float m_wheelsDampingCompression;`
         * @remarks C++: `btScalar m_wheelsDampingCompression;` (bullet/src/BulletDynamics/Vehicle/btWheelInfo.h:29)
         */
        m_wheelsDampingCompression: number;
        get_m_wheelsDampingRelaxation(): number;
        set_m_wheelsDampingRelaxation(m_wheelsDampingRelaxation: number): void;
        /** @remarks IDL: `attribute float m_wheelsDampingRelaxation;`
         * @remarks C++: `btScalar m_wheelsDampingRelaxation;` (bullet/src/BulletDynamics/Vehicle/btWheelInfo.h:30)
         */
        m_wheelsDampingRelaxation: number;
        get_m_frictionSlip(): number;
        set_m_frictionSlip(m_frictionSlip: number): void;
        /** @remarks IDL: `attribute float m_frictionSlip;`
         * @remarks C++: `btScalar m_frictionSlip;` (bullet/src/BulletDynamics/Vehicle/btWheelInfo.h:31)
         */
        m_frictionSlip: number;
        get_m_maxSuspensionForce(): number;
        set_m_maxSuspensionForce(m_maxSuspensionForce: number): void;
        /** @remarks IDL: `attribute float m_maxSuspensionForce;`
         * @remarks C++: `btScalar m_maxSuspensionForce;` (bullet/src/BulletDynamics/Vehicle/btWheelInfo.h:32)
         */
        m_maxSuspensionForce: number;
        get_m_bIsFrontWheel(): boolean;
        set_m_bIsFrontWheel(m_bIsFrontWheel: boolean): void;
        /** @remarks IDL: `attribute boolean m_bIsFrontWheel;`
         * @remarks C++: `bool m_bIsFrontWheel;` (bullet/src/BulletDynamics/Vehicle/btWheelInfo.h:33)
         */
        m_bIsFrontWheel: boolean;
    }
    /** btWheelInfo 包含每个车轮的摩擦和悬挂信息。
     * @remarks IDL: `interface btWheelInfo`
     * @remarks C++: `class btWheelInfo` (bullet/src/BulletDynamics/Vehicle/btWheelInfo.h:38)
     */
    class btWheelInfo {
        get_m_suspensionStiffness(): number;
        set_m_suspensionStiffness(m_suspensionStiffness: number): void;
        /** const
         * @remarks IDL: `attribute float m_suspensionStiffness;`
         * @remarks C++: `btScalar m_suspensionStiffness;` (bullet/src/BulletDynamics/Vehicle/btWheelInfo.h:64)
         */
        m_suspensionStiffness: number;
        get_m_frictionSlip(): number;
        set_m_frictionSlip(m_frictionSlip: number): void;
        /** @remarks IDL: `attribute float m_frictionSlip;`
         * @remarks C++: `btScalar m_frictionSlip;` (bullet/src/BulletDynamics/Vehicle/btWheelInfo.h:67)
         */
        m_frictionSlip: number;
        get_m_engineForce(): number;
        set_m_engineForce(m_engineForce: number): void;
        /** @remarks IDL: `attribute float m_engineForce;`
         * @remarks C++: `btScalar m_engineForce;` (bullet/src/BulletDynamics/Vehicle/btWheelInfo.h:74)
         */
        m_engineForce: number;
        get_m_rollInfluence(): number;
        set_m_rollInfluence(m_rollInfluence: number): void;
        /** @remarks IDL: `attribute float m_rollInfluence;`
         * @remarks C++: `btScalar m_rollInfluence;` (bullet/src/BulletDynamics/Vehicle/btWheelInfo.h:71)
         */
        m_rollInfluence: number;
        get_m_suspensionRestLength1(): number;
        set_m_suspensionRestLength1(m_suspensionRestLength1: number): void;
        /** const
         * @remarks IDL: `attribute float m_suspensionRestLength1;`
         * @remarks C++: `btScalar m_suspensionRestLength1;` (bullet/src/BulletDynamics/Vehicle/btWheelInfo.h:60)
         */
        m_suspensionRestLength1: number;
        get_m_wheelsRadius(): number;
        set_m_wheelsRadius(m_wheelsRadius: number): void;
        /** const
         * @remarks IDL: `attribute float m_wheelsRadius;`
         * @remarks C++: `btScalar m_wheelsRadius;` (bullet/src/BulletDynamics/Vehicle/btWheelInfo.h:63)
         */
        m_wheelsRadius: number;
        get_m_wheelsDampingCompression(): number;
        set_m_wheelsDampingCompression(m_wheelsDampingCompression: number): void;
        /** const
         * @remarks IDL: `attribute float m_wheelsDampingCompression;`
         * @remarks C++: `btScalar m_wheelsDampingCompression;` (bullet/src/BulletDynamics/Vehicle/btWheelInfo.h:65)
         */
        m_wheelsDampingCompression: number;
        get_m_wheelsDampingRelaxation(): number;
        set_m_wheelsDampingRelaxation(m_wheelsDampingRelaxation: number): void;
        /** const
         * @remarks IDL: `attribute float m_wheelsDampingRelaxation;`
         * @remarks C++: `btScalar m_wheelsDampingRelaxation;` (bullet/src/BulletDynamics/Vehicle/btWheelInfo.h:66)
         */
        m_wheelsDampingRelaxation: number;
        get_m_steering(): number;
        set_m_steering(m_steering: number): void;
        /** @remarks IDL: `attribute float m_steering;`
         * @remarks C++: `btScalar m_steering;` (bullet/src/BulletDynamics/Vehicle/btWheelInfo.h:68)
         */
        m_steering: number;
        get_m_maxSuspensionForce(): number;
        set_m_maxSuspensionForce(m_maxSuspensionForce: number): void;
        /** @remarks IDL: `attribute float m_maxSuspensionForce;`
         * @remarks C++: `btScalar m_maxSuspensionForce;` (bullet/src/BulletDynamics/Vehicle/btWheelInfo.h:72)
         */
        m_maxSuspensionForce: number;
        get_m_maxSuspensionTravelCm(): number;
        set_m_maxSuspensionTravelCm(m_maxSuspensionTravelCm: number): void;
        /** @remarks IDL: `attribute float m_maxSuspensionTravelCm;`
         * @remarks C++: `btScalar m_maxSuspensionTravelCm;` (bullet/src/BulletDynamics/Vehicle/btWheelInfo.h:61)
         */
        m_maxSuspensionTravelCm: number;
        get_m_wheelsSuspensionForce(): number;
        set_m_wheelsSuspensionForce(m_wheelsSuspensionForce: number): void;
        /** 由悬挂计算
         * @remarks IDL: `attribute float m_wheelsSuspensionForce;`
         * @remarks C++: `btScalar m_wheelsSuspensionForce;` (bullet/src/BulletDynamics/Vehicle/btWheelInfo.h:113)
         */
        m_wheelsSuspensionForce: number;
        get_m_bIsFrontWheel(): boolean;
        set_m_bIsFrontWheel(m_bIsFrontWheel: boolean): void;
        /** @remarks IDL: `attribute boolean m_bIsFrontWheel;`
         * @remarks C++: `bool m_bIsFrontWheel;` (bullet/src/BulletDynamics/Vehicle/btWheelInfo.h:78)
         */
        m_bIsFrontWheel: boolean;
        get_m_raycastInfo(): RaycastInfo;
        set_m_raycastInfo(m_raycastInfo: RaycastInfo): void;
        /** @remarks IDL: `attribute RaycastInfo m_raycastInfo;`
         * @remarks C++: `RaycastInfo m_raycastInfo;` (bullet/src/BulletDynamics/Vehicle/btWheelInfo.h:53)
         */
        m_raycastInfo: RaycastInfo;
        get_m_chassisConnectionPointCS(): btVector3;
        set_m_chassisConnectionPointCS(m_chassisConnectionPointCS: btVector3): void;
        /** const
         * @remarks IDL: `attribute btVector3 m_chassisConnectionPointCS;`
         * @remarks C++: `btVector3 m_chassisConnectionPointCS;` (bullet/src/BulletDynamics/Vehicle/btWheelInfo.h:57)
         */
        m_chassisConnectionPointCS: btVector3;
        constructor(ci: btWheelInfoConstructionInfo);
        /** @remarks IDL: `float getSuspensionRestLength ();`
         * @remarks C++: `btScalar getSuspensionRestLength() const;` (bullet/src/BulletDynamics/Vehicle/btWheelInfo.h:62)
         */
        getSuspensionRestLength(): number;
        /** @remarks IDL: `void  updateWheel ([Const, Ref] btRigidBody chassis, [Ref] RaycastInfo raycastInfo);`
         * @remarks C++: `void updateWheel(const btRigidBody &, RaycastInfo &);` (bullet/src/BulletDynamics/Vehicle/btWheelInfo.h:108)
         */
        updateWheel(chassis: btRigidBody, raycastInfo: RaycastInfo): void;
        get_m_worldTransform(): btTransform;
        set_m_worldTransform(m_worldTransform: btTransform): void;
        /** @remarks IDL: `attribute btTransform m_worldTransform;`
         * @remarks C++: `btTransform m_worldTransform;` (bullet/src/BulletDynamics/Vehicle/btWheelInfo.h:55)
         */
        m_worldTransform: btTransform;
        get_m_wheelDirectionCS(): btVector3;
        set_m_wheelDirectionCS(m_wheelDirectionCS: btVector3): void;
        /** const
         * @remarks IDL: `attribute btVector3 m_wheelDirectionCS;`
         * @remarks C++: `btVector3 m_wheelDirectionCS;` (bullet/src/BulletDynamics/Vehicle/btWheelInfo.h:58)
         */
        m_wheelDirectionCS: btVector3;
        get_m_wheelAxleCS(): btVector3;
        set_m_wheelAxleCS(m_wheelAxleCS: btVector3): void;
        /** 由转向修改或保持不变
         * @remarks IDL: `attribute btVector3 m_wheelAxleCS;`
         * @remarks C++: `btVector3 m_wheelAxleCS;` (bullet/src/BulletDynamics/Vehicle/btWheelInfo.h:59)
         */
        m_wheelAxleCS: btVector3;
        get_m_rotation(): number;
        set_m_rotation(m_rotation: number): void;
        /** @remarks IDL: `attribute float m_rotation;`
         * @remarks C++: `btScalar m_rotation;` (bullet/src/BulletDynamics/Vehicle/btWheelInfo.h:69)
         */
        m_rotation: number;
        get_m_deltaRotation(): number;
        set_m_deltaRotation(m_deltaRotation: number): void;
        /** @remarks IDL: `attribute float m_deltaRotation;`
         * @remarks C++: `btScalar m_deltaRotation;` (bullet/src/BulletDynamics/Vehicle/btWheelInfo.h:70)
         */
        m_deltaRotation: number;
        get_m_brake(): number;
        set_m_brake(m_brake: number): void;
        /** @remarks IDL: `attribute float m_brake;`
         * @remarks C++: `btScalar m_brake;` (bullet/src/BulletDynamics/Vehicle/btWheelInfo.h:76)
         */
        m_brake: number;
        get_m_clippedInvContactDotSuspension(): number;
        set_m_clippedInvContactDotSuspension(m_clippedInvContactDotSuspension: number): void;
        /** @remarks IDL: `attribute float  m_clippedInvContactDotSuspension;`
         * @remarks C++: `btScalar m_clippedInvContactDotSuspension;` (bullet/src/BulletDynamics/Vehicle/btWheelInfo.h:110)
         */
        m_clippedInvContactDotSuspension: number;
        get_m_suspensionRelativeVelocity(): number;
        set_m_suspensionRelativeVelocity(m_suspensionRelativeVelocity: number): void;
        /** @remarks IDL: `attribute float  m_suspensionRelativeVelocity;`
         * @remarks C++: `btScalar m_suspensionRelativeVelocity;` (bullet/src/BulletDynamics/Vehicle/btWheelInfo.h:111)
         */
        m_suspensionRelativeVelocity: number;
        get_m_skidInfo(): number;
        set_m_skidInfo(m_skidInfo: number): void;
        /** @remarks IDL: `attribute float  m_skidInfo;`
         * @remarks C++: `btScalar m_skidInfo;` (bullet/src/BulletDynamics/Vehicle/btWheelInfo.h:114)
         */
        m_skidInfo: number;
    }
    /** 允许车辆和角色等动作在 btDynamicsWorld 内更新的基础接口
     * @remarks IDL: `interface btActionInterface`
     * @remarks C++: `class btActionInterface` (bullet/src/BulletDynamics/Dynamics/btActionInterface.h:26)
     */
    class btActionInterface {
        /** @remarks IDL: `void updateAction (btCollisionWorld collisionWorld, float deltaTimeStep);`
         * @remarks C++: `void updateAction(btCollisionWorld *, btScalar);` (bullet/src/BulletDynamics/Dynamics/btActionInterface.h:39)
         */
        updateAction(collisionWorld: btCollisionWorld, deltaTimeStep: number): void;
    }
    /** btKinematicCharacterController 是支持在世界中滑动运动的对象。
     * 它使用幽灵对象和凸体扫掠测试来检测即将发生的碰撞，并结合离散碰撞检测从穿透中恢复。
     * btKinematicCharacterController 与动态刚体之间的交互需要用户显式实现。
     * @remarks IDL: `interface btKinematicCharacterController`
     * @remarks C++: `class btKinematicCharacterController` (bullet/src/BulletDynamics/Character/btKinematicCharacterController.h:37)
     */
    class btKinematicCharacterController extends btActionInterface {
        constructor(ghostObject: btPairCachingGhostObject, convexShape: btConvexShape, stepHeight: number, upAxis?: number);
        /** @remarks IDL: `void setUpAxis (long axis);`
         * @remarks C++: `void setUpAxis(int);` (bullet/src/BulletDynamics/Character/btKinematicCharacterController.h:115)
         */
        setUpAxis(axis: number): void;
        /** 这或许应称为 setPositionIncrementPerSimulatorStep。
         * 这既不是方向也不是速度，而是要
         * 每次仿真迭代都增加位置，无论
         * dt 的大小。
         * 此调用将重置 setVelocityForTimeInterval() 设置的任何速度。
         * @remarks IDL: `void setWalkDirection ([Const,Ref] btVector3 walkDirection);`
         * @remarks C++: `void setWalkDirection(const btVector3 &);` (bullet/src/BulletDynamics/Character/btKinematicCharacterController.h:129)
         */
        setWalkDirection(walkDirection: btVector3): void;
        /** 调用者提供一个速度，角色应按此速度移动
         * 给定时间段。时间段结束后，速度被重置
         * 为零。
         * 此调用将重置 setWalkDirection() 设置的任何行走方向。
         * 负时间间隔将导致无运动。
         * @remarks IDL: `void setVelocityForTimeInterval ([Const,Ref] btVector3 velocity, float timeInterval);`
         * @remarks C++: `void setVelocityForTimeInterval(const btVector3 &, btScalar);` (bullet/src/BulletDynamics/Character/btKinematicCharacterController.h:136)
         */
        setVelocityForTimeInterval(velocity: btVector3, timeInterval: number): void;
        /** @remarks IDL: `void warp ([Const, Ref]btVector3 origin);`
         * @remarks C++: `void warp(const btVector3 &);` (bullet/src/BulletDynamics/Character/btKinematicCharacterController.h:140)
         */
        warp(origin: btVector3): void;
        /** @remarks IDL: `void preStep (btCollisionWorld collisionWorld);`
         * @remarks C++: `void preStep(btCollisionWorld *);` (bullet/src/BulletDynamics/Character/btKinematicCharacterController.h:142)
         */
        preStep(collisionWorld: btCollisionWorld): void;
        /** @remarks IDL: `void playerStep (btCollisionWorld collisionWorld, float dt);`
         * @remarks C++: `void playerStep(btCollisionWorld *, btScalar);` (bullet/src/BulletDynamics/Character/btKinematicCharacterController.h:143)
         */
        playerStep(collisionWorld: btCollisionWorld, dt: number): void;
        /** @remarks IDL: `void setFallSpeed (float fallSpeed);`
         * @remarks C++: `void setFallSpeed(btScalar);` (bullet/src/BulletDynamics/Character/btKinematicCharacterController.h:145)
         */
        setFallSpeed(fallSpeed: number): void;
        /** @remarks IDL: `void setJumpSpeed (float jumpSpeed);`
         * @remarks C++: `void setJumpSpeed(btScalar);` (bullet/src/BulletDynamics/Character/btKinematicCharacterController.h:146)
         */
        setJumpSpeed(jumpSpeed: number): void;
        /** @remarks IDL: `void setMaxJumpHeight (float maxJumpHeight);`
         * @remarks C++: `void setMaxJumpHeight(btScalar);` (bullet/src/BulletDynamics/Character/btKinematicCharacterController.h:147)
         */
        setMaxJumpHeight(maxJumpHeight: number): void;
        /** @remarks IDL: `boolean canJump ();`
         * @remarks C++: `bool canJump() const;` (bullet/src/BulletDynamics/Character/btKinematicCharacterController.h:148)
         */
        canJump(): boolean;
        /** @remarks IDL: `void jump ();`
         * @remarks C++: `void jump();` (bullet/src/BulletDynamics/Character/btKinematicCharacterController.h:150)
         */
        jump(): void;
        /** @remarks IDL: `void setGravity (float gravity);`
         * @remarks C++: `void setGravity(btScalar);` (bullet/src/BulletDynamics/Character/btKinematicCharacterController.h:152)
         */
        setGravity(gravity: number): void;
        /** @remarks IDL: `float getGravity ();`
         * @remarks C++: `btScalar getGravity() const;` (bullet/src/BulletDynamics/Character/btKinematicCharacterController.h:153)
         */
        getGravity(): number;
        /** 最大坡度决定控制器能爬上的最大角度。
         * 坡度角以弧度为单位。
         * @remarks IDL: `void setMaxSlope (float slopeRadians);`
         * @remarks C++: `void setMaxSlope(btScalar);` (bullet/src/BulletDynamics/Character/btKinematicCharacterController.h:157)
         */
        setMaxSlope(slopeRadians: number): void;
        /** @remarks IDL: `float getMaxSlope ();`
         * @remarks C++: `btScalar getMaxSlope() const;` (bullet/src/BulletDynamics/Character/btKinematicCharacterController.h:158)
         */
        getMaxSlope(): number;
        /** @remarks IDL: `btPairCachingGhostObject getGhostObject ();`
         * @remarks C++: `btPairCachingGhostObject * getGhostObject();` (bullet/src/BulletDynamics/Character/btKinematicCharacterController.h:160)
         */
        getGhostObject(): btPairCachingGhostObject;
        /** @remarks IDL: `void setUseGhostSweepTest (boolean useGhostObjectSweepTest);`
         * @remarks C++: `void setUseGhostSweepTest(bool);` (bullet/src/BulletDynamics/Character/btKinematicCharacterController.h:161)
         */
        setUseGhostSweepTest(useGhostObjectSweepTest: boolean): void;
        /** @remarks IDL: `boolean onGround ();`
         * @remarks C++: `bool onGround() const;` (bullet/src/BulletDynamics/Character/btKinematicCharacterController.h:166)
         */
        onGround(): boolean;
        /** @remarks IDL: `void setUpInterpolate (boolean value);`
         * @remarks C++: `void setUpInterpolate(bool);` (bullet/src/BulletDynamics/Character/btKinematicCharacterController.h:167)
         */
        setUpInterpolate(value: boolean): void;
    }
    /** 射线投射车辆，一种非常特殊的约束，可将刚体变成车辆。
     * @remarks IDL: `interface btRaycastVehicle`
     * @remarks C++: `class btRaycastVehicle` (bullet/src/BulletDynamics/Vehicle/btRaycastVehicle.h:25)
     */
    class btRaycastVehicle extends btActionInterface {
        constructor(tuning: btVehicleTuning, chassis: btRigidBody, raycaster: btVehicleRaycaster);
        /** @remarks IDL: `void applyEngineForce(float force, long wheel);`
         * @remarks C++: `void applyEngineForce(btScalar, int);` (bullet/src/BulletDynamics/Vehicle/btRaycastVehicle.h:109)
         */
        applyEngineForce(force: number, wheel: number): void;
        /** @remarks IDL: `void setSteeringValue(float steering, long wheel);`
         * @remarks C++: `void setSteeringValue(btScalar, int);` (bullet/src/BulletDynamics/Vehicle/btRaycastVehicle.h:106)
         */
        setSteeringValue(steering: number, wheel: number): void;
        /** @remarks IDL: `btTransform getWheelTransformWS(long wheelIndex);`
         * @remarks C++: `const btTransform & getWheelTransformWS(int) const;` (bullet/src/BulletDynamics/Vehicle/btRaycastVehicle.h:111)
         */
        getWheelTransformWS(wheelIndex: number): btTransform;
        /** @remarks IDL: `void updateWheelTransform(long wheelIndex, boolean interpolatedTransform);`
         * @remarks C++: `void updateWheelTransform(int, bool);` (bullet/src/BulletDynamics/Vehicle/btRaycastVehicle.h:113)
         */
        updateWheelTransform(wheelIndex: number, interpolatedTransform: boolean): void;
        /** @remarks IDL: `btWheelInfo addWheel([Const, Ref] btVector3 connectionPointCS0, [Const, Ref] btVector3 wheelDirectionCS0, [Const, Ref] btVector3 wheelAxleCS, float suspensionRestLength, float wheelRadius, [Const, Ref] btVehicleTuning tuning, boolean isFrontWheel);`
         * @remarks C++: `btWheelInfo & addWheel(const btVector3 &, const btVector3 &, const btVector3 &, btScalar, btScalar, const btVehicleTuning &, bool);` (bullet/src/BulletDynamics/Vehicle/btRaycastVehicle.h:117)
         */
        addWheel(connectionPointCS0: btVector3, wheelDirectionCS0: btVector3, wheelAxleCS: btVector3, suspensionRestLength: number, wheelRadius: number, tuning: btVehicleTuning, isFrontWheel: boolean): btWheelInfo;
        /** @remarks IDL: `long getNumWheels();`
         * @remarks C++: `int getNumWheels() const;` (bullet/src/BulletDynamics/Vehicle/btRaycastVehicle.h:119)
         */
        getNumWheels(): number;
        /** @remarks IDL: `btRigidBody getRigidBody();`
         * @remarks C++: `btRigidBody * getRigidBody();` (bullet/src/BulletDynamics/Vehicle/btRaycastVehicle.h:146)
         */
        getRigidBody(): btRigidBody;
        /** @remarks IDL: `btWheelInfo getWheelInfo(long index);`
         * @remarks C++: `const btWheelInfo & getWheelInfo(int) const;` (bullet/src/BulletDynamics/Vehicle/btRaycastVehicle.h:126)
         */
        getWheelInfo(index: number): btWheelInfo;
        /** @remarks IDL: `void setBrake(float brake, long wheelIndex);`
         * @remarks C++: `void setBrake(btScalar, int);` (bullet/src/BulletDynamics/Vehicle/btRaycastVehicle.h:133)
         */
        setBrake(brake: number, wheelIndex: number): void;
        /** @remarks IDL: `void setCoordinateSystem(long rightIndex, long upIndex, long forwardIndex);`
         * @remarks C++: `void setCoordinateSystem(int, int, int);` (bullet/src/BulletDynamics/Vehicle/btRaycastVehicle.h:190)
         */
        setCoordinateSystem(rightIndex: number, upIndex: number, forwardIndex: number): void;
        /** 车辆速度（若速度向量与前进向量同向则为正）
         * @remarks IDL: `float getCurrentSpeedKmHour();`
         * @remarks C++: `btScalar getCurrentSpeedKmHour() const;` (bullet/src/BulletDynamics/Vehicle/btRaycastVehicle.h:185)
         */
        getCurrentSpeedKmHour(): number;
        /** @remarks IDL: `btTransform getChassisWorldTransform();`
         * @remarks C++: `const btTransform & getChassisWorldTransform() const;` (bullet/src/BulletDynamics/Vehicle/btRaycastVehicle.h:95)
         */
        getChassisWorldTransform(): btTransform;
        /** @remarks IDL: `float rayCast([Ref] btWheelInfo wheel);`
         * @remarks C++: `btScalar rayCast(btWheelInfo &);` (bullet/src/BulletDynamics/Vehicle/btRaycastVehicle.h:97)
         */
        rayCast(wheel: btWheelInfo): number;
        /** @remarks IDL: `void updateVehicle(float step);`
         * @remarks C++: `void updateVehicle(btScalar);` (bullet/src/BulletDynamics/Vehicle/btRaycastVehicle.h:99)
         */
        updateVehicle(step: number): void;
        /** @remarks IDL: `void resetSuspension();`
         * @remarks C++: `void resetSuspension();` (bullet/src/BulletDynamics/Vehicle/btRaycastVehicle.h:102)
         */
        resetSuspension(): void;
        /** @remarks IDL: `float getSteeringValue(long wheel);`
         * @remarks C++: `btScalar getSteeringValue(int) const;` (bullet/src/BulletDynamics/Vehicle/btRaycastVehicle.h:104)
         */
        getSteeringValue(wheel: number): number;
        /** @remarks IDL: `void updateWheelTransformsWS([Ref] btWheelInfo wheel, optional boolean interpolatedTransform);`
         * @remarks C++: `void updateWheelTransformsWS(btWheelInfo &, bool);` (bullet/src/BulletDynamics/Vehicle/btRaycastVehicle.h:130)
         */
        updateWheelTransformsWS(wheel: btWheelInfo, interpolatedTransform?: boolean): void;
        /** @remarks IDL: `void setPitchControl(float pitch);`
         * @remarks C++: `void setPitchControl(btScalar);` (bullet/src/BulletDynamics/Vehicle/btRaycastVehicle.h:135)
         */
        setPitchControl(pitch: number): void;
        /** @remarks IDL: `void updateSuspension(float deltaTime);`
         * @remarks C++: `void updateSuspension(btScalar);` (bullet/src/BulletDynamics/Vehicle/btRaycastVehicle.h:140)
         */
        updateSuspension(deltaTime: number): void;
        /** @remarks IDL: `void updateFriction(float timeStep);`
         * @remarks C++: `void updateFriction(btScalar);` (bullet/src/BulletDynamics/Vehicle/btRaycastVehicle.h:142)
         */
        updateFriction(timeStep: number): void;
        /** @remarks IDL: `long getRightAxis();`
         * @remarks C++: `int getRightAxis() const;` (bullet/src/BulletDynamics/Vehicle/btRaycastVehicle.h:156)
         */
        getRightAxis(): number;
        /** @remarks IDL: `long getUpAxis();`
         * @remarks C++: `int getUpAxis() const;` (bullet/src/BulletDynamics/Vehicle/btRaycastVehicle.h:160)
         */
        getUpAxis(): number;
        /** @remarks IDL: `long getForwardAxis();`
         * @remarks C++: `int getForwardAxis() const;` (bullet/src/BulletDynamics/Vehicle/btRaycastVehicle.h:165)
         */
        getForwardAxis(): number;
        /** 世界空间前向向量
         * @remarks IDL: `btVector3 getForwardVector();`
         * @remarks C++: `btVector3 getForwardVector() const;` (bullet/src/BulletDynamics/Vehicle/btRaycastVehicle.h:172)
         */
        getForwardVector(): btVector3;
        /** 向后兼容
         * @remarks IDL: `long getUserConstraintType();`
         * @remarks C++: `int getUserConstraintType() const;` (bullet/src/BulletDynamics/Vehicle/btRaycastVehicle.h:199)
         */
        getUserConstraintType(): number;
        /** @remarks IDL: `void setUserConstraintType(long userConstraintType);`
         * @remarks C++: `void setUserConstraintType(int);` (bullet/src/BulletDynamics/Vehicle/btRaycastVehicle.h:204)
         */
        setUserConstraintType(userConstraintType: number): void;
        /** @remarks IDL: `void setUserConstraintId(long uid);`
         * @remarks C++: `void setUserConstraintId(int);` (bullet/src/BulletDynamics/Vehicle/btRaycastVehicle.h:209)
         */
        setUserConstraintId(uid: number): void;
        /** @remarks IDL: `long getUserConstraintId();`
         * @remarks C++: `int getUserConstraintId() const;` (bullet/src/BulletDynamics/Vehicle/btRaycastVehicle.h:214)
         */
        getUserConstraintId(): number;
    }
    /** btGhostObject 可以跟踪所有重叠的对象
     * 默认情况下，此重叠基于 AABB
     * 这对于创建角色控制器、碰撞传感器/触发器、爆炸等很有用。
     * 我们计划为 btGhostObject 添加 rayTest 和其他查询
     * @remarks IDL: `interface btGhostObject`
     * @remarks C++: `class btGhostObject` (bullet/src/BulletCollision/CollisionDispatch/btGhostObject.h:34)
     */
    class btGhostObject extends btCollisionObject {
        constructor();
        /** @remarks IDL: `long getNumOverlappingObjects();`
         * @remarks C++: `int getNumOverlappingObjects() const;` (bullet/src/BulletCollision/CollisionDispatch/btGhostObject.h:55)
         */
        getNumOverlappingObjects(): number;
        /** @remarks IDL: `btCollisionObject getOverlappingObject(long index);`
         * @remarks C++: `btCollisionObject * getOverlappingObject(int);` (bullet/src/BulletCollision/CollisionDispatch/btGhostObject.h:60)
         */
        getOverlappingObject(index: number): btCollisionObject;
    }
    class btPairCachingGhostObject extends btGhostObject {
        constructor();
    }
    /** btGhostPairCallback 接口将重叠对的添加和移除从 btBroadphaseInterface 转发给 btGhostObject。
     * @remarks IDL: `interface btGhostPairCallback`
     * @remarks C++: `class btGhostPairCallback` (bullet/src/BulletCollision/CollisionDispatch/btGhostObject.h:124)
     */
    class btGhostPairCallback {
        constructor();
    }
    /** btSoftBodyWorldInfo
     * @remarks IDL: `interface btSoftBodyWorldInfo`
     * @remarks C++: `class btSoftBodyWorldInfo` (bullet/src/BulletSoftBody/btSoftBody.h:43)
     */
    class btSoftBodyWorldInfo {
        constructor();
        get_air_density(): number;
        set_air_density(air_density: number): void;
        /** @remarks IDL: `attribute float air_density;`
         * @remarks C++: `btScalar air_density;` (bullet/src/BulletSoftBody/btSoftBody.h:45)
         */
        air_density: number;
        get_water_density(): number;
        set_water_density(water_density: number): void;
        /** @remarks IDL: `attribute float water_density;`
         * @remarks C++: `btScalar water_density;` (bullet/src/BulletSoftBody/btSoftBody.h:46)
         */
        water_density: number;
        get_water_offset(): number;
        set_water_offset(water_offset: number): void;
        /** @remarks IDL: `attribute float water_offset;`
         * @remarks C++: `btScalar water_offset;` (bullet/src/BulletSoftBody/btSoftBody.h:47)
         */
        water_offset: number;
        get_m_maxDisplacement(): number;
        set_m_maxDisplacement(m_maxDisplacement: number): void;
        /** @remarks IDL: `attribute float m_maxDisplacement;`
         * @remarks C++: `btScalar m_maxDisplacement;` (bullet/src/BulletSoftBody/btSoftBody.h:48)
         */
        m_maxDisplacement: number;
        get_water_normal(): btVector3;
        set_water_normal(water_normal: btVector3): void;
        /** @remarks IDL: `attribute btVector3 water_normal;`
         * @remarks C++: `btVector3 water_normal;` (bullet/src/BulletSoftBody/btSoftBody.h:49)
         */
        water_normal: btVector3;
        get_m_broadphase(): btBroadphaseInterface;
        set_m_broadphase(m_broadphase: btBroadphaseInterface): void;
        /** @remarks IDL: `attribute btBroadphaseInterface m_broadphase;`
         * @remarks C++: `btBroadphaseInterface * m_broadphase;` (bullet/src/BulletSoftBody/btSoftBody.h:50)
         */
        m_broadphase: btBroadphaseInterface;
        get_m_dispatcher(): btDispatcher;
        set_m_dispatcher(m_dispatcher: btDispatcher): void;
        /** @remarks IDL: `attribute btDispatcher m_dispatcher;`
         * @remarks C++: `btDispatcher * m_dispatcher;` (bullet/src/BulletSoftBody/btSoftBody.h:51)
         */
        m_dispatcher: btDispatcher;
        get_m_gravity(): btVector3;
        set_m_gravity(m_gravity: btVector3): void;
        /** @remarks IDL: `attribute btVector3 m_gravity;`
         * @remarks C++: `btVector3 m_gravity;` (bullet/src/BulletSoftBody/btSoftBody.h:52)
         */
        m_gravity: btVector3;
    }
    /** 面
     * @remarks IDL: `interface Face`
     * @remarks C++: `class Face` (bullet/src/BulletSoftBody/btSoftBody.h:245)
     */
    class Face {
        get_m_n(): ReadonlyArray<Node>;
        set_m_n(m_n: ReadonlyArray<Node>): void;
        /** 节点指针集
         * @remarks IDL: `attribute Node[] m_n;`
         * @remarks C++: `Node *[3] m_n;` (bullet/src/BulletSoftBody/btSoftBody.h:247)
         */
        m_n: ReadonlyArray<Node>;
        get_m_normal(): btVector3;
        set_m_normal(m_normal: btVector3): void;
        /** 法线
         * @remarks IDL: `attribute btVector3 m_normal;`
         * @remarks C++: `btVector3 m_normal;` (bullet/src/BulletSoftBody/btSoftBody.h:248)
         */
        m_normal: btVector3;
        get_m_ra(): number;
        set_m_ra(m_ra: number): void;
        /** 静止区域
         * @remarks IDL: `attribute float m_ra;`
         * @remarks C++: `btScalar m_ra;` (bullet/src/BulletSoftBody/btSoftBody.h:249)
         */
        m_ra: number;
    }
    class tFaceArray {
        size(): number;
        at(n: number): Face;
    }
    /** 节点
     * @remarks IDL: `interface Node`
     * @remarks C++: `class Node` (bullet/src/BulletSoftBody/btSoftBody.h:221)
     */
    class Node {
        get_m_x(): btVector3;
        set_m_x(m_x: btVector3): void;
        /** 位置
         * @remarks IDL: `attribute btVector3 m_x;`
         * @remarks C++: `btVector3 m_x;` (bullet/src/BulletSoftBody/btSoftBody.h:223)
         */
        m_x: btVector3;
        get_m_q(): btVector3;
        set_m_q(m_q: btVector3): void;
        /** 上一步位置
         * @remarks IDL: `attribute btVector3 m_q;`
         * @remarks C++: `btVector3 m_q;` (bullet/src/BulletSoftBody/btSoftBody.h:224)
         */
        m_q: btVector3;
        get_m_v(): btVector3;
        set_m_v(m_v: btVector3): void;
        /** 速度
         * @remarks IDL: `attribute btVector3 m_v;`
         * @remarks C++: `btVector3 m_v;` (bullet/src/BulletSoftBody/btSoftBody.h:225)
         */
        m_v: btVector3;
        get_m_f(): btVector3;
        set_m_f(m_f: btVector3): void;
        /** 力累加器
         * @remarks IDL: `attribute btVector3 m_f;`
         * @remarks C++: `btVector3 m_f;` (bullet/src/BulletSoftBody/btSoftBody.h:226)
         */
        m_f: btVector3;
        get_m_n(): btVector3;
        set_m_n(m_n: btVector3): void;
        /** 法线
         * @remarks IDL: `attribute btVector3 m_n;`
         * @remarks C++: `btVector3 m_n;` (bullet/src/BulletSoftBody/btSoftBody.h:227)
         */
        m_n: btVector3;
        get_m_im(): number;
        set_m_im(m_im: number): void;
        /** 1/质量
         * @remarks IDL: `attribute float m_im;`
         * @remarks C++: `btScalar m_im;` (bullet/src/BulletSoftBody/btSoftBody.h:228)
         */
        m_im: number;
        get_m_area(): number;
        set_m_area(m_area: number): void;
        /** 面积
         * @remarks IDL: `attribute float m_area;`
         * @remarks C++: `btScalar m_area;` (bullet/src/BulletSoftBody/btSoftBody.h:229)
         */
        m_area: number;
    }
    class tNodeArray {
        size(): number;
        at(n: number): Node;
    }
    /** 材质
     * @remarks IDL: `interface Material`
     * @remarks C++: `class Material` (bullet/src/BulletSoftBody/btSoftBody.h:207)
     */
    class Material {
        get_m_kLST(): number;
        set_m_kLST(m_kLST: number): void;
        /** 线性刚度系数 [0,1]
         * @remarks IDL: `attribute float m_kLST;`
         * @remarks C++: `btScalar m_kLST;` (bullet/src/BulletSoftBody/btSoftBody.h:209)
         */
        m_kLST: number;
        get_m_kAST(): number;
        set_m_kAST(m_kAST: number): void;
        /** 面积/角度刚度系数 [0,1]
         * @remarks IDL: `attribute float m_kAST;`
         * @remarks C++: `btScalar m_kAST;` (bullet/src/BulletSoftBody/btSoftBody.h:210)
         */
        m_kAST: number;
        get_m_kVST(): number;
        set_m_kVST(m_kVST: number): void;
        /** 体积刚度系数 [0,1]
         * @remarks IDL: `attribute float m_kVST;`
         * @remarks C++: `btScalar m_kVST;` (bullet/src/BulletSoftBody/btSoftBody.h:211)
         */
        m_kVST: number;
        get_m_flags(): number;
        set_m_flags(m_flags: number): void;
        /** 标志
         * @remarks IDL: `attribute long m_flags;`
         * @remarks C++: `int m_flags;` (bullet/src/BulletSoftBody/btSoftBody.h:212)
         */
        m_flags: number;
    }
    class tMaterialArray {
        size(): number;
        at(n: number): Material;
    }
    /** 锚点
     * @remarks IDL: `interface Anchor`
     * @remarks C++: `class Anchor` (bullet/src/BulletSoftBody/btSoftBody.h:285)
     */
    class Anchor {
        get_m_node(): Node;
        set_m_node(m_node: Node): void;
        /** 节点指针
         * @remarks IDL: `attribute Node m_node;`
         * @remarks C++: `Node * m_node;` (bullet/src/BulletSoftBody/btSoftBody.h:287)
         */
        m_node: Node;
        get_m_local(): btVector3;
        set_m_local(m_local: btVector3): void;
        /** 物体空间中的锚点位置
         * @remarks IDL: `attribute btVector3 m_local;`
         * @remarks C++: `btVector3 m_local;` (bullet/src/BulletSoftBody/btSoftBody.h:288)
         */
        m_local: btVector3;
        get_m_body(): btRigidBody;
        set_m_body(m_body: btRigidBody): void;
        /** 物体
         * @remarks IDL: `attribute btRigidBody m_body;`
         * @remarks C++: `btRigidBody * m_body;` (bullet/src/BulletSoftBody/btSoftBody.h:289)
         */
        m_body: btRigidBody;
        get_m_influence(): number;
        set_m_influence(m_influence: number): void;
        /** @remarks IDL: `attribute float m_influence;`
         * @remarks C++: `btScalar m_influence;` (bullet/src/BulletSoftBody/btSoftBody.h:290)
         */
        m_influence: number;
        get_m_c0(): btMatrix3x3;
        set_m_c0(m_c0: btMatrix3x3): void;
        /** 冲量矩阵
         * @remarks IDL: `attribute btMatrix3x3 m_c0;`
         * @remarks C++: `btMatrix3x3 m_c0;` (bullet/src/BulletSoftBody/btSoftBody.h:291)
         */
        m_c0: btMatrix3x3;
        get_m_c1(): btVector3;
        set_m_c1(m_c1: btVector3): void;
        /** 相对锚点
         * @remarks IDL: `attribute btVector3 m_c1;`
         * @remarks C++: `btVector3 m_c1;` (bullet/src/BulletSoftBody/btSoftBody.h:292)
         */
        m_c1: btVector3;
        get_m_c2(): number;
        set_m_c2(m_c2: number): void;
        /** ima*dt
         * @remarks IDL: `attribute float m_c2;`
         * @remarks C++: `btScalar m_c2;` (bullet/src/BulletSoftBody/btSoftBody.h:293)
         */
        m_c2: number;
    }
    class tAnchorArray {
        size(): number;
        at(n: number): Anchor;
        clear(): void;
        push_back(val: Anchor): void;
        pop_back(): void;
    }
    /** 配置
     * @remarks IDL: `interface Config`
     * @remarks C++: `class Config` (bullet/src/BulletSoftBody/btSoftBody.h:562)
     */
    class Config {
        get_kVCF(): number;
        set_kVCF(kVCF: number): void;
        /** 速度校正因子（Baumgarte）
         * @remarks IDL: `attribute float kVCF;`
         * @remarks C++: `btScalar kVCF;` (bullet/src/BulletSoftBody/btSoftBody.h:565)
         */
        kVCF: number;
        get_kDP(): number;
        set_kDP(kDP: number): void;
        /** 阻尼系数 [0,1]
         * @remarks IDL: `attribute float kDP;`
         * @remarks C++: `btScalar kDP;` (bullet/src/BulletSoftBody/btSoftBody.h:566)
         */
        kDP: number;
        get_kDG(): number;
        set_kDG(kDG: number): void;
        /** 阻力系数 [0,+inf]
         * @remarks IDL: `attribute float kDG;`
         * @remarks C++: `btScalar kDG;` (bullet/src/BulletSoftBody/btSoftBody.h:567)
         */
        kDG: number;
        get_kLF(): number;
        set_kLF(kLF: number): void;
        /** 升力系数 [0,+inf]
         * @remarks IDL: `attribute float kLF;`
         * @remarks C++: `btScalar kLF;` (bullet/src/BulletSoftBody/btSoftBody.h:568)
         */
        kLF: number;
        get_kPR(): number;
        set_kPR(kPR: number): void;
        /** 压力系数 [-inf,+inf]
         * @remarks IDL: `attribute float kPR;`
         * @remarks C++: `btScalar kPR;` (bullet/src/BulletSoftBody/btSoftBody.h:569)
         */
        kPR: number;
        get_kVC(): number;
        set_kVC(kVC: number): void;
        /** 体积守恒系数 [0,+inf]
         * @remarks IDL: `attribute float kVC;`
         * @remarks C++: `btScalar kVC;` (bullet/src/BulletSoftBody/btSoftBody.h:570)
         */
        kVC: number;
        get_kDF(): number;
        set_kDF(kDF: number): void;
        /** 动摩擦系数 [0,1]
         * @remarks IDL: `attribute float kDF;`
         * @remarks C++: `btScalar kDF;` (bullet/src/BulletSoftBody/btSoftBody.h:571)
         */
        kDF: number;
        get_kMT(): number;
        set_kMT(kMT: number): void;
        /** 姿态匹配系数 [0,1]
         * @remarks IDL: `attribute float kMT;`
         * @remarks C++: `btScalar kMT;` (bullet/src/BulletSoftBody/btSoftBody.h:572)
         */
        kMT: number;
        get_kCHR(): number;
        set_kCHR(kCHR: number): void;
        /** 刚体接触硬度 [0,1]
         * @remarks IDL: `attribute float kCHR;`
         * @remarks C++: `btScalar kCHR;` (bullet/src/BulletSoftBody/btSoftBody.h:573)
         */
        kCHR: number;
        get_kKHR(): number;
        set_kKHR(kKHR: number): void;
        /** 动力学接触硬度 [0,1]
         * @remarks IDL: `attribute float kKHR;`
         * @remarks C++: `btScalar kKHR;` (bullet/src/BulletSoftBody/btSoftBody.h:574)
         */
        kKHR: number;
        get_kSHR(): number;
        set_kSHR(kSHR: number): void;
        /** 软体接触硬度 [0,1]
         * @remarks IDL: `attribute float kSHR;`
         * @remarks C++: `btScalar kSHR;` (bullet/src/BulletSoftBody/btSoftBody.h:575)
         */
        kSHR: number;
        get_kAHR(): number;
        set_kAHR(kAHR: number): void;
        /** 锚点硬度 [0,1]
         * @remarks IDL: `attribute float kAHR;`
         * @remarks C++: `btScalar kAHR;` (bullet/src/BulletSoftBody/btSoftBody.h:576)
         */
        kAHR: number;
        get_kSRHR_CL(): number;
        set_kSRHR_CL(kSRHR_CL: number): void;
        /** 软体与刚体硬度 [0,1]（仅簇）
         * @remarks IDL: `attribute float kSRHR_CL;`
         * @remarks C++: `btScalar kSRHR_CL;` (bullet/src/BulletSoftBody/btSoftBody.h:577)
         */
        kSRHR_CL: number;
        get_kSKHR_CL(): number;
        set_kSKHR_CL(kSKHR_CL: number): void;
        /** 软体与动力学硬度 [0,1]（仅簇）
         * @remarks IDL: `attribute float kSKHR_CL;`
         * @remarks C++: `btScalar kSKHR_CL;` (bullet/src/BulletSoftBody/btSoftBody.h:578)
         */
        kSKHR_CL: number;
        get_kSSHR_CL(): number;
        set_kSSHR_CL(kSSHR_CL: number): void;
        /** 软体与软体硬度 [0,1]（仅簇）
         * @remarks IDL: `attribute float kSSHR_CL;`
         * @remarks C++: `btScalar kSSHR_CL;` (bullet/src/BulletSoftBody/btSoftBody.h:579)
         */
        kSSHR_CL: number;
        get_kSR_SPLT_CL(): number;
        set_kSR_SPLT_CL(kSR_SPLT_CL: number): void;
        /** 软体与刚体冲量分配 [0,1]（仅簇）
         * @remarks IDL: `attribute float kSR_SPLT_CL;`
         * @remarks C++: `btScalar kSR_SPLT_CL;` (bullet/src/BulletSoftBody/btSoftBody.h:580)
         */
        kSR_SPLT_CL: number;
        get_kSK_SPLT_CL(): number;
        set_kSK_SPLT_CL(kSK_SPLT_CL: number): void;
        /** 软体与刚体冲量分配 [0,1]（仅簇）
         * @remarks IDL: `attribute float kSK_SPLT_CL;`
         * @remarks C++: `btScalar kSK_SPLT_CL;` (bullet/src/BulletSoftBody/btSoftBody.h:581)
         */
        kSK_SPLT_CL: number;
        get_kSS_SPLT_CL(): number;
        set_kSS_SPLT_CL(kSS_SPLT_CL: number): void;
        /** 软体与刚体冲量分配 [0,1]（仅簇）
         * @remarks IDL: `attribute float kSS_SPLT_CL;`
         * @remarks C++: `btScalar kSS_SPLT_CL;` (bullet/src/BulletSoftBody/btSoftBody.h:582)
         */
        kSS_SPLT_CL: number;
        get_maxvolume(): number;
        set_maxvolume(maxvolume: number): void;
        /** 姿态的最大体积比
         * @remarks IDL: `attribute float maxvolume;`
         * @remarks C++: `btScalar maxvolume;` (bullet/src/BulletSoftBody/btSoftBody.h:583)
         */
        maxvolume: number;
        get_timescale(): number;
        set_timescale(timescale: number): void;
        /** 时间缩放
         * @remarks IDL: `attribute float timescale;`
         * @remarks C++: `btScalar timescale;` (bullet/src/BulletSoftBody/btSoftBody.h:584)
         */
        timescale: number;
        get_viterations(): number;
        set_viterations(viterations: number): void;
        /** 速度求解器迭代次数
         * @remarks IDL: `attribute long viterations;`
         * @remarks C++: `int viterations;` (bullet/src/BulletSoftBody/btSoftBody.h:585)
         */
        viterations: number;
        get_piterations(): number;
        set_piterations(piterations: number): void;
        /** 位置求解器迭代次数
         * @remarks IDL: `attribute long piterations;`
         * @remarks C++: `int piterations;` (bullet/src/BulletSoftBody/btSoftBody.h:586)
         */
        piterations: number;
        get_diterations(): number;
        set_diterations(diterations: number): void;
        /** 漂移求解器迭代次数
         * @remarks IDL: `attribute long diterations;`
         * @remarks C++: `int diterations;` (bullet/src/BulletSoftBody/btSoftBody.h:587)
         */
        diterations: number;
        get_citerations(): number;
        set_citerations(citerations: number): void;
        /** 簇求解器迭代次数
         * @remarks IDL: `attribute long citerations;`
         * @remarks C++: `int citerations;` (bullet/src/BulletSoftBody/btSoftBody.h:588)
         */
        citerations: number;
        get_collisions(): number;
        set_collisions(collisions: number): void;
        /** 碰撞标志
         * @remarks IDL: `attribute long collisions;`
         * @remarks C++: `int collisions;` (bullet/src/BulletSoftBody/btSoftBody.h:589)
         */
        collisions: number;
    }
    /** btSoftBody 是用于模拟布料和体积软体的类。
     * btSoftBody 与 btRigidBody/btCollisionObject 之间存在双向交互。
     * @remarks IDL: `interface btSoftBody`
     * @remarks C++: `class btSoftBody` (bullet/src/BulletSoftBody/btSoftBody.h:71)
     */
    class btSoftBody extends btCollisionObject {
        constructor(worldInfo: btSoftBodyWorldInfo, node_count: number, x: btVector3, m: ReadonlyArray<number>);
        get_m_cfg(): Config;
        set_m_cfg(m_cfg: Config): void;
        /** 配置
         * @remarks IDL: `attribute Config m_cfg;`
         * @remarks C++: `Config m_cfg;` (bullet/src/BulletSoftBody/btSoftBody.h:648)
         */
        m_cfg: Config;
        get_m_nodes(): tNodeArray;
        set_m_nodes(m_nodes: tNodeArray): void;
        /** 节点集
         * @remarks IDL: `attribute tNodeArray m_nodes;`
         * @remarks C++: `tNodeArray m_nodes;` (bullet/src/BulletSoftBody/btSoftBody.h:654)
         */
        m_nodes: tNodeArray;
        get_m_faces(): tFaceArray;
        set_m_faces(m_faces: tFaceArray): void;
        /** 面集
         * @remarks IDL: `attribute tFaceArray m_faces;`
         * @remarks C++: `tFaceArray m_faces;` (bullet/src/BulletSoftBody/btSoftBody.h:656)
         */
        m_faces: tFaceArray;
        get_m_materials(): tMaterialArray;
        set_m_materials(m_materials: tMaterialArray): void;
        /** 材质集
         * @remarks IDL: `attribute tMaterialArray m_materials;`
         * @remarks C++: `tMaterialArray m_materials;` (bullet/src/BulletSoftBody/btSoftBody.h:662)
         */
        m_materials: tMaterialArray;
        get_m_anchors(): tAnchorArray;
        set_m_anchors(m_anchors: tAnchorArray): void;
        /** 锚点集
         * @remarks IDL: `attribute tAnchorArray m_anchors;`
         * @remarks C++: `tAnchorArray m_anchors;` (bullet/src/BulletSoftBody/btSoftBody.h:658)
         */
        m_anchors: tAnchorArray;
        /** @remarks IDL: `boolean checkLink( long node0, long node1);`
         * @remarks C++: `bool checkLink(int, int) const;` (bullet/src/BulletSoftBody/btSoftBody.h:708)
         */
        checkLink(node0: number, node1: number): boolean;
        /** 检查是否存在面
         * @remarks IDL: `boolean checkFace( long node0, long node1, long node2);`
         * @remarks C++: `bool checkFace(int, int, int) const;` (bullet/src/BulletSoftBody/btSoftBody.h:713)
         */
        checkFace(node0: number, node1: number, node2: number): boolean;
        /** 追加材质
         * @remarks IDL: `Material appendMaterial();`
         * @remarks C++: `Material * appendMaterial();` (bullet/src/BulletSoftBody/btSoftBody.h:717)
         */
        appendMaterial(): Material;
        /** 追加节点
         * @remarks IDL: `void appendNode( [Const, Ref] btVector3 x, float m);`
         * @remarks C++: `void appendNode(const btVector3 &, btScalar);` (bullet/src/BulletSoftBody/btSoftBody.h:736)
         */
        appendNode(x: btVector3, m: number): void;
        /** @remarks IDL: `void appendLink( long node0, long node1, Material mat, boolean bcheckexist);`
         * @remarks C++: `void appendLink(int, int, Material *, bool);` (bullet/src/BulletSoftBody/btSoftBody.h:739)
         */
        appendLink(node0: number, node1: number, mat: Material, bcheckexist: boolean): void;
        /** @remarks IDL: `void appendFace( long node0, long node1, long node2, Material mat);`
         * @remarks C++: `void appendFace(int, int, int, Material *);` (bullet/src/BulletSoftBody/btSoftBody.h:749)
         */
        appendFace(node0: number, node1: number, node2: number, mat: Material): void;
        /** @remarks IDL: `void appendTetra( long node0, long node1, long node2, long node3, Material mat);`
         * @remarks C++: `void appendTetra(int, int, int, int, Material *);` (bullet/src/BulletSoftBody/btSoftBody.h:755)
         */
        appendTetra(node0: number, node1: number, node2: number, node3: number, mat: Material): void;
        /** 追加锚点
         * @remarks IDL: `void appendAnchor( long node, btRigidBody body, boolean disableCollisionBetweenLinkedBodies, float influence);`
         * @remarks C++: `void appendAnchor(int, btRigidBody *, bool, btScalar);` (bullet/src/BulletSoftBody/btSoftBody.h:763)
         */
        appendAnchor(node: number, body: btRigidBody, disableCollisionBetweenLinkedBodies: boolean, influence: number): void;
        /** 向物体的某个节点添加力（或重力）
         * @remarks IDL: `void addForce([Const, Ref] btVector3 force, long node);`
         * @remarks C++: `void addForce(const btVector3 &, int);` (bullet/src/BulletSoftBody/btSoftBody.h:777)
         */
        addForce(force: btVector3): void;
        /** 向物体的某个节点添加力（或重力）
         * @remarks IDL: `void addForce([Const, Ref] btVector3 force, long node);`
         * @remarks C++: `void addForce(const btVector3 &, int);` (bullet/src/BulletSoftBody/btSoftBody.h:777)
         */
        addForce(force: btVector3, node: number): void;
        /** 向物体的某个节点添加空气动力
         * @remarks IDL: `void addAeroForceToNode([Const, Ref] btVector3 windVelocity, long nodeIndex);`
         * @remarks C++: `void addAeroForceToNode(const btVector3 &, int);` (bullet/src/BulletSoftBody/btSoftBody.h:780)
         */
        addAeroForceToNode(windVelocity: btVector3, nodeIndex: number): void;
        /** 获取总质量
         * @remarks IDL: `float getTotalMass();`
         * @remarks C++: `btScalar getTotalMass() const;` (bullet/src/BulletSoftBody/btSoftBody.h:800)
         */
        getTotalMass(): number;
        /** 设置总质量（按先前的质量加权）
         * @remarks IDL: `void setTotalMass( float mass, boolean fromfaces);`
         * @remarks C++: `void setTotalMass(btScalar, bool);` (bullet/src/BulletSoftBody/btSoftBody.h:802)
         */
        setTotalMass(mass: number, fromfaces: boolean): void;
        /** 设置质量
         * @remarks IDL: `void setMass(long node, float mass);`
         * @remarks C++: `void setMass(int, btScalar);` (bullet/src/BulletSoftBody/btSoftBody.h:795)
         */
        setMass(node: number, mass: number): void;
        /** 变换
         * @remarks IDL: `void transform( [Const, Ref] btTransform trs);`
         * @remarks C++: `void transform(const btTransform &);` (bullet/src/BulletSoftBody/btSoftBody.h:811)
         */
        transform(trs: btTransform): void;
        /** 平移
         * @remarks IDL: `void translate( [Const, Ref] btVector3 trs);`
         * @remarks C++: `void translate(const btVector3 &);` (bullet/src/BulletSoftBody/btSoftBody.h:813)
         */
        translate(trs: btVector3): void;
        /** 旋转
         * @remarks IDL: `void rotate( [Const, Ref] btQuaternion rot);`
         * @remarks C++: `void rotate(const btQuaternion &);` (bullet/src/BulletSoftBody/btSoftBody.h:815)
         */
        rotate(rot: btQuaternion): void;
        /** 缩放
         * @remarks IDL: `void scale(  [Const, Ref] btVector3 scl);`
         * @remarks C++: `void scale(const btVector3 &);` (bullet/src/BulletSoftBody/btSoftBody.h:817)
         */
        scale(scl: btVector3): void;
        /** 生成簇（K 均值）
         * generateClusters 中 k=0 时，将为每个四面体或三角形创建一个凸簇
         * 否则将使用近似方法（性能更好）
         * @remarks IDL: `long generateClusters(long k, optional long maxiterations);`
         * @remarks C++: `int generateClusters(int, int);` (bullet/src/BulletSoftBody/btSoftBody.h:855)
         */
        generateClusters(k: number, maxiterations?: number): number;
        /** 根据邻接图中的距离生成弯曲约束
         * @remarks IDL: `long generateBendingConstraints(long distance, Material mat);`
         * @remarks C++: `int generateBendingConstraints(int, Material *);` (bullet/src/BulletSoftBody/btSoftBody.h:845)
         */
        generateBendingConstraints(distance: number, mat: Material): number;
        /** 投射
         * @remarks IDL: `btSoftBody upcast(btCollisionObject colObj);`
         * @remarks C++: `const btSoftBody * upcast(const btCollisionObject *);` (bullet/src/BulletSoftBody/btSoftBody.h:931)
         */
        upcast(colObj: btCollisionObject): btSoftBody;
        /** 获取所有弹簧静止长度的缩放
         * @remarks IDL: `float getRestLengthScale();`
         * @remarks C++: `btScalar getRestLengthScale();` (bullet/src/BulletSoftBody/btSoftBody.h:819)
         */
        getRestLengthScale(): number;
        /** 缩放所有弹簧的静止长度
         * @remarks IDL: `void setRestLengthScale(float restLength);`
         * @remarks C++: `void setRestLengthScale(btScalar);` (bullet/src/BulletSoftBody/btSoftBody.h:821)
         */
        setRestLengthScale(restLength: number): void;

  /**
   * @remarks IDL: `void setFixedRopeChainEnabled(boolean enabled);`
   */
  setFixedRopeChainEnabled(enabled: boolean): void;
  /**
   * @remarks IDL: `boolean getFixedRopeChainEnabled();`
   */
  getFixedRopeChainEnabled(): boolean;
  /**
   * @remarks IDL: `void setFixedRopeChainRestSegmentLength(float restLength);`
   */
  setFixedRopeChainRestSegmentLength(restLength: number): void;
  /**
   * @remarks IDL: `float getFixedRopeChainRestSegmentLength();`
   */
  getFixedRopeChainRestSegmentLength(): number;
  /**
   * @remarks IDL: `void setFixedRopeChainIterations(long iterations);`
   */
  setFixedRopeChainIterations(iterations: number): void;
  /**
   * @remarks IDL: `long getFixedRopeChainIterations();`
   */
  getFixedRopeChainIterations(): number;
  /**
   * @remarks IDL: `void setFixedRopeChainStretchCapEnabled(boolean enabled);`
   */
  setFixedRopeChainStretchCapEnabled(enabled: boolean): void;
  /**
   * @remarks IDL: `boolean getFixedRopeChainStretchCapEnabled();`
   */
  getFixedRopeChainStretchCapEnabled(): boolean;
  /**
   * @remarks IDL: `void setFixedRopeChainMaxLength(float maxLength);`
   */
  setFixedRopeChainMaxLength(maxLength: number): void;
  /**
   * @remarks IDL: `float getFixedRopeChainMaxLength();`
   */
  getFixedRopeChainMaxLength(): number;
    }
    /** btSoftBodyRigidBodyCollisionConfiguration 在 btDefaultCollisionConfiguration 之上添加软体交互
     * @remarks IDL: `interface btSoftBodyRigidBodyCollisionConfiguration`
     * @remarks C++: `class btSoftBodyRigidBodyCollisionConfiguration` (bullet/src/BulletSoftBody/btSoftBodyRigidBodyCollisionConfiguration.h:26)
     */
    class btSoftBodyRigidBodyCollisionConfiguration extends btDefaultCollisionConfiguration {
        constructor(info?: btDefaultCollisionConstructionInfo);
    }
    class btSoftBodySolver {
    }
    class btDefaultSoftBodySolver extends btSoftBodySolver {
        constructor();
    }
    class btSoftBodyArray {
        size(): number;
        at(n: number): btSoftBody;
    }
    /** btDiscreteDynamicsWorld 提供离散刚体仿真
     * 这些类取代了已废弃的 CcdPhysicsEnvironment/CcdPhysicsController
     * @remarks IDL: `interface btSoftRigidDynamicsWorld`
     * @remarks C++: `class btSoftRigidDynamicsWorld` (bullet/src/BulletSoftBody/btSoftRigidDynamicsWorld.h:26)
     */
    class btSoftRigidDynamicsWorld extends btDiscreteDynamicsWorld {
        constructor(dispatcher: btDispatcher, pairCache: btBroadphaseInterface, constraintSolver: btConstraintSolver, collisionConfiguration: btCollisionConfiguration, softBodySolver: btSoftBodySolver);
        /** @remarks IDL: `void addSoftBody(btSoftBody body, short collisionFilterGroup, short collisionFilterMask);`
         * @remarks C++: `void addSoftBody(btSoftBody *, short, short);` (bullet/src/BulletSoftBody/btSoftRigidDynamicsWorld.h:57)
         */
        addSoftBody(body: btSoftBody, collisionFilterGroup: number, collisionFilterMask: number): void;
        /** @remarks IDL: `void removeSoftBody(btSoftBody body);`
         * @remarks C++: `void removeSoftBody(btSoftBody *);` (bullet/src/BulletSoftBody/btSoftRigidDynamicsWorld.h:59)
         */
        removeSoftBody(body: btSoftBody): void;
        /** removeCollisionObject 会先检查它是否为刚体，若是则调用 removeRigidBody，否则调用 btDiscreteDynamicsWorld::removeCollisionObject
         * @remarks IDL: `void removeCollisionObject(btCollisionObject collisionObject);`
         * @remarks C++: `void removeCollisionObject(btCollisionObject *);` (bullet/src/BulletSoftBody/btSoftRigidDynamicsWorld.h:62)
         */
        removeCollisionObject(collisionObject: btCollisionObject): void;
        /** @remarks IDL: `btSoftBodyWorldInfo getWorldInfo();`
         * @remarks C++: `btSoftBodyWorldInfo & getWorldInfo();` (bullet/src/BulletSoftBody/btSoftRigidDynamicsWorld.h:67)
         */
        getWorldInfo(): btSoftBodyWorldInfo;
        /** @remarks IDL: `btSoftBodyArray getSoftBodyArray();`
         * @remarks C++: `btSoftBodyArray & getSoftBodyArray();` (bullet/src/BulletSoftBody/btSoftRigidDynamicsWorld.h:81)
         */
        getSoftBodyArray(): btSoftBodyArray;
    }
    /** @remarks IDL: `interface btSoftBodyHelpers`
     * @remarks C++: `class btSoftBodyHelpers` (bullet/src/BulletSoftBody/btSoftBodyHelpers.h:45)
     */
    class btSoftBodyHelpers {
        constructor();
        /** 创建绳索
         * @remarks IDL: `btSoftBody CreateRope([Ref] btSoftBodyWorldInfo worldInfo, [Const, Ref] btVector3 from, [Const, Ref] btVector3 to, long res, long fixeds);`
         * @remarks C++: `btSoftBody * CreateRope(btSoftBodyWorldInfo &, const btVector3 &, const btVector3 &, int, int);` (bullet/src/BulletSoftBody/btSoftBodyHelpers.h:76)
         */
        CreateRope(worldInfo: btSoftBodyWorldInfo, from: btVector3, to: btVector3, res: number, fixeds: number): btSoftBody;
        /** 创建面片
         * @remarks IDL: `btSoftBody CreatePatch([Ref] btSoftBodyWorldInfo worldInfo, [Const, Ref] btVector3 corner00, [Const, Ref] btVector3 corner10, [Const, Ref] btVector3 corner01, [Const, Ref] btVector3 corner11, long resx, long resy, long fixeds, boolean gendiags);`
         * @remarks C++: `btSoftBody * CreatePatch(btSoftBodyWorldInfo &, const btVector3 &, const btVector3 &, const btVector3 &, const btVector3 &, int, int, int, bool);` (bullet/src/BulletSoftBody/btSoftBodyHelpers.h:82)
         */
        CreatePatch(worldInfo: btSoftBodyWorldInfo, corner00: btVector3, corner10: btVector3, corner01: btVector3, corner11: btVector3, resx: number, resy: number, fixeds: number, gendiags: boolean): btSoftBody;
        /** 创建带 UV 纹理坐标的面片
         * @remarks IDL: `btSoftBody CreatePatchUV([Ref] btSoftBodyWorldInfo worldInfo, [Const, Ref] btVector3 corner00, [Const, Ref] btVector3 corner10, [Const, Ref] btVector3 corner01, [Const, Ref] btVector3 corner11, long resx, long resy, long fixeds, boolean gendiags, float[] tex_coords);`
         * @remarks C++: `btSoftBody * CreatePatchUV(btSoftBodyWorldInfo &, const btVector3 &, const btVector3 &, const btVector3 &, const btVector3 &, int, int, int, bool, float *);` (bullet/src/BulletSoftBody/btSoftBodyHelpers.h:92)
         */
        CreatePatchUV(worldInfo: btSoftBodyWorldInfo, corner00: btVector3, corner10: btVector3, corner01: btVector3, corner11: btVector3, resx: number, resy: number, fixeds: number, gendiags: boolean, tex_coords: ReadonlyArray<number>): btSoftBody;
        /** 创建椭球体
         * @remarks IDL: `btSoftBody CreateEllipsoid([Ref] btSoftBodyWorldInfo worldInfo, [Const, Ref] btVector3 center, [Const, Ref] btVector3 radius, long res);`
         * @remarks C++: `btSoftBody * CreateEllipsoid(btSoftBodyWorldInfo &, const btVector3 &, const btVector3 &, int);` (bullet/src/BulletSoftBody/btSoftBodyHelpers.h:104)
         */
        CreateEllipsoid(worldInfo: btSoftBodyWorldInfo, center: btVector3, radius: btVector3, res: number): btSoftBody;
        /** 从三角网格创建
         * @remarks IDL: `btSoftBody CreateFromTriMesh([Ref] btSoftBodyWorldInfo worldInfo, float[] vertices, long[] triangles, long ntriangles, boolean randomizeConstraints);`
         * @remarks C++: `btSoftBody * CreateFromTriMesh(btSoftBodyWorldInfo &, const btScalar *, const int *, int, bool);` (bullet/src/BulletSoftBody/btSoftBodyHelpers.h:109)
         */
        CreateFromTriMesh(worldInfo: btSoftBodyWorldInfo, vertices: ReadonlyArray<number>, triangles: ReadonlyArray<number>, ntriangles: number, randomizeConstraints: boolean): btSoftBody;
        /** 从凸包创建
         * @remarks IDL: `btSoftBody CreateFromConvexHull([Ref] btSoftBodyWorldInfo worldInfo, [Const] btVector3 vertices, long nvertices, boolean randomizeConstraints);`
         * @remarks C++: `btSoftBody * CreateFromConvexHull(btSoftBodyWorldInfo &, const btVector3 *, int, bool);` (bullet/src/BulletSoftBody/btSoftBodyHelpers.h:115)
         */
        CreateFromConvexHull(worldInfo: btSoftBodyWorldInfo, vertices: btVector3, nvertices: number, randomizeConstraints: boolean): btSoftBody;
    }
}

/* ===== Emscripten 运行时手写片段（types/ammo-runtime-extra.d.ts），由 gen-ammo-dts.js 追加 ===== */
/**
 * ammo-runtime-extra.d.ts
 *
 * 手写片段：声明 Emscripten 运行时挂在 `Ammo` 上的成员
 * （来自 `EXTRA_EXPORTED_RUNTIME_METHODS` / 运行时赋值，不在 `ammo.idl` 中，
 * 因此 webidl2ts 生成不出来）。
 *
 * 本文件**不是独立可消费的声明文件**：它没有 import/export，单独引入不会合并进
 * `ammo.d.ts` 的 default export 类型。`types/gen-ammo-dts.js` 会在生成 `ammo.d.ts`
 * 时把本文件内容追加到 `ammo.d.ts` 末尾（见 `types/README.md`），追加后与
 * `declare function Ammo` 处于同一文件作用域，才会合并进 `typeof Ammo`。
 */
declare module Ammo {
    /**
     * 把 JS 函数注册进 wasm 函数表并返回其函数指针。
     *
     * 签名串使用 `INTERNAL_TICK_CALLBACK_SIGNATURE`（当前为 "vif"，即
     * `void(int worldPtr, float timeStep)`）。使用完毕必须调用 `removeFunction(ptr)`
     * 释放槽位，否则函数表会泄漏。
     */
    function addFunction<TArgs extends unknown[] = unknown[], TResult = unknown>(func: (...args: TArgs) => TResult, signature: string): number;

    /** 释放 `addFunction` 返回的函数指针（移除 wasm 函数表里的槽位）。 */
    function removeFunction(ptr: number): void;

    /** 把 wasm 内存中的指针还原成对应绑定类的对象。 */
    function wrapPointer<T>(ptr: number, clazz: abstract new (...args: never[]) => T): T;

    /** `setInternalTickCallback` 回调的 wasm 签名，值为 "vif"：`void(int worldPtr, float timeStep)`。 */
    const INTERNAL_TICK_CALLBACK_SIGNATURE: string;
}

declare module Ammo {
    interface btCollisionShape {
        resources?: btTriangleMesh[];
        _compoundOffset?: {x?: number; y?: number; z?: number;};
        _childOffset?: {pos: {x: number; y: number; z: number;}; quat: {x: number; y: number; z: number; w: number;}; scale: {x: number; y: number; z: number;}; margin?: number;};
    }
    interface btRigidBody {
        name?: string;
        threeObject?: PhysicsObjectLike;
    }
    interface btCollisionObject {
        name?: string;
    }
    interface btStridingMeshInterface {
        resources?: btTriangleMesh[];
    }

    /** 把碰撞对象包装器转换为指定绑定类（Ammo 运行时提供） */
    function castObject<T>(obj: object, type: abstract new (...args: never[]) => T): T;
}
