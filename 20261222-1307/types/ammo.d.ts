export default Ammo;
declare function Ammo<T>(target?: T): Promise<T & typeof Ammo>;
declare module Ammo {
    function destroy(obj: any): void;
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
    /** The btIDebugDraw interface class allows hooking up a debug renderer to visually debug simulations.
     * Typical use case: create a debug drawer object, and assign it to a btCollisionWorld or btDynamicsWorld using setDebugDrawer and call debugDrawWorld.
     * A class that implements the btIDebugDraw interface has to implement the drawLine method at a minimum.
     * For color arguments the X,Y,Z components refer to Red, Green and Blue each in the range [0..1]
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
    class DebugDrawer {
        constructor();
        drawLine(from: btVector3, to: btVector3, color: btVector3): void;
        drawContactPoint(pointOnB: btVector3, normalOnB: btVector3, distance: number, lifeTime: number, color: btVector3): void;
        reportErrorWarning(warningString: string): void;
        draw3dText(location: btVector3, textString: string): void;
        setDebugMode(debugMode: number): void;
        getDebugMode(): number;
    }
    /** btVector3 can be used to represent 3D points and vectors.
     * It has an un-used w component to suit 16-byte alignment when btVector3 is stored in containers. This extra component can be used by derived classes (Quaternion?) or by user
     * Ideally, this class should be replaced by a platform optimized SIMD version that keeps the data in registers
     * @remarks IDL: `interface btVector3`
     * @remarks C++: `class btVector3` (bullet/src/LinearMath/btVector3.h:84)
     */
    class btVector3 {
        constructor();
        constructor(x: number, y: number, z: number);
        /** Return the length of the vector
         * @remarks IDL: `float length();`
         * @remarks C++: `btScalar length() const;` (bullet/src/LinearMath/btVector3.h:264)
         */
        length(): number;
        /** Return the x value
         * @remarks IDL: `float x();`
         * @remarks C++: `const btScalar & x() const;` (bullet/src/LinearMath/btVector3.h:576)
         */
        x(): number;
        /** Return the y value
         * @remarks IDL: `float y();`
         * @remarks C++: `const btScalar & y() const;` (bullet/src/LinearMath/btVector3.h:578)
         */
        y(): number;
        /** Return the z value
         * @remarks IDL: `float z();`
         * @remarks C++: `const btScalar & z() const;` (bullet/src/LinearMath/btVector3.h:580)
         */
        z(): number;
        /** Set the x value
         * @remarks IDL: `void setX(float x);`
         * @remarks C++: `void setX(btScalar);` (bullet/src/LinearMath/btVector3.h:568)
         */
        setX(x: number): void;
        /** Set the y value
         * @remarks IDL: `void setY(float y);`
         * @remarks C++: `void setY(btScalar);` (bullet/src/LinearMath/btVector3.h:570)
         */
        setY(y: number): void;
        /** Set the z value
         * @remarks IDL: `void setZ(float z);`
         * @remarks C++: `void setZ(btScalar);` (bullet/src/LinearMath/btVector3.h:572)
         */
        setZ(z: number): void;
        /** @remarks IDL: `void setValue(float x, float y, float z);`
         * @remarks C++: `void setValue(const btScalar &, const btScalar &, const btScalar &);` (bullet/src/LinearMath/btVector3.h:641)
         */
        setValue(x: number, y: number, z: number): void;
        /** Normalize this vector
         * x^2 + y^2 + z^2 = 1
         * @remarks IDL: `void normalize();`
         * @remarks C++: `btVector3 & normalize();` (bullet/src/LinearMath/btVector3.h:298)
         */
        normalize(): void;
        /** Return a rotated version of this vector
         * @param wAxis The axis to rotate about
         * @param angle The angle to rotate by
         * @remarks IDL: `btVector3 rotate([Ref] btVector3 wAxis, float angle);`
         * @remarks C++: `btVector3 rotate(const btVector3 &, const btScalar) const;` (bullet/src/LinearMath/btVector3.h:349)
         */
        rotate(wAxis: btVector3, angle: number): btVector3;
        /** Return the dot product
         * @param v The other vector in the dot product
         * @remarks IDL: `float dot([Ref] btVector3 v);`
         * @remarks C++: `btScalar dot(const btVector3 &) const;` (bullet/src/LinearMath/btVector3.h:236)
         */
        dot(v: btVector3): number;
        /** Return the length of the vector squared
         * @remarks IDL: `float length2();`
         * @remarks C++: `btScalar length2() const;` (bullet/src/LinearMath/btVector3.h:258)
         */
        length2(): number;
        /** Return the distance between the ends of this and another vector
         * This is symantically treating the vector like a point
         * @remarks IDL: `float distance([Const, Ref] btVector3 v);`
         * @remarks C++: `btScalar distance(const btVector3 &) const;` (bullet/src/LinearMath/btVector3.h:281)
         */
        distance(v: btVector3): number;
        /** Return the distance squared between the ends of this and another vector
         * This is symantically treating the vector like a point
         * @remarks IDL: `float distance2([Const, Ref] btVector3 v);`
         * @remarks C++: `btScalar distance2(const btVector3 &) const;` (bullet/src/LinearMath/btVector3.h:277)
         */
        distance2(v: btVector3): number;
        /** Return a normalized version of this vector
         * @remarks IDL: `btVector3 normalized();`
         * @remarks C++: `btVector3 normalized() const;` (bullet/src/LinearMath/btVector3.h:344)
         */
        normalized(): btVector3;
        /** Return a vector will the absolute values of each element
         * @remarks IDL: `btVector3 absolute();`
         * @remarks C++: `btVector3 absolute() const;` (bullet/src/LinearMath/btVector3.h:361)
         */
        absolute(): btVector3;
        /** Return the cross product between this and another vector
         * @param v The other vector
         * @remarks IDL: `btVector3 cross([Const, Ref] btVector3 v);`
         * @remarks C++: `btVector3 cross(const btVector3 &) const;` (bullet/src/LinearMath/btVector3.h:378)
         */
        cross(v: btVector3): btVector3;
        /** Return the linear interpolation between this and another vector
         * @param v The other vector
         * @param t The ration of this to v (t = 0 => return this, t=1 => return other)
         * @remarks IDL: `btVector3 lerp([Const, Ref] btVector3 v, float t);`
         * @remarks C++: `btVector3 lerp(const btVector3 &, const btScalar &) const;` (bullet/src/LinearMath/btVector3.h:521)
         */
        lerp(v: btVector3, t: number): btVector3;
        /** Set each element to the min of the current values and the values of another btVector3
         * @param other The other btVector3 to compare with
         * @remarks IDL: `void setMin([Const, Ref] btVector3 v);`
         * @remarks C++: `void setMin(const btVector3 &);` (bullet/src/LinearMath/btVector3.h:627)
         */
        setMin(v: btVector3): void;
        /** Set each element to the max of the current values and the values of another btVector3
         * @param other The other btVector3 to compare with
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
    /** btVector3 can be used to represent 3D points and vectors.
     * It has an un-used w component to suit 16-byte alignment when btVector3 is stored in containers. This extra component can be used by derived classes (Quaternion?) or by user
     * Ideally, this class should be replaced by a platform optimized SIMD version that keeps the data in registers
     * @remarks IDL: `interface btVector4`
     * @remarks C++: `class btVector4` (bullet/src/LinearMath/btVector3.h:1077)
     */
    class btVector4 extends btVector3 {
        constructor();
        constructor(x: number, y: number, z: number, w: number);
        /** Return the w value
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
    /** The btQuaternion implements quaternion to perform linear algebra rotations in combination with btMatrix3x3, btVector3 and btTransform.
     * @remarks IDL: `interface btQuaternion`
     * @remarks C++: `class btQuaternion` (bullet/src/LinearMath/btQuaternion.h:48)
     */
    class btQuaternion extends btQuadWord {
        constructor(x: number, y: number, z: number, w: number);
        /** @remarks IDL: `void setValue(float x, float y, float z, float w);`
         */
        setValue(x: number, y: number, z: number, w: number): void;
        /** Set the quaternion using euler angles
         * @param yaw Angle around Z
         * @param pitch Angle around Y
         * @param roll Angle around X
         * @remarks IDL: `void setEulerZYX(float z, float y, float x);`
         * @remarks C++: `void setEulerZYX(const btScalar &, const btScalar &, const btScalar &);` (bullet/src/LinearMath/btQuaternion.h:137)
         */
        setEulerZYX(z: number, y: number, x: number): void;
        /** Set the rotation using axis angle notation
         * @param axis The axis around which to rotate
         * @param angle The magnitude of the rotation in Radians
         * @remarks IDL: `void setRotation([Ref] btVector3 axis, float angle);`
         * @remarks C++: `void setRotation(const btVector3 &, const btScalar &);` (bullet/src/LinearMath/btQuaternion.h:105)
         */
        setRotation(axis: btVector3, angle: number): void;
        /** Normalize the quaternion
         * Such that x^2 + y^2 + z^2 +w^2 = 1
         * @remarks IDL: `void normalize();`
         * @remarks C++: `btQuaternion & normalize();` (bullet/src/LinearMath/btQuaternion.h:332)
         */
        normalize(): void;
        /** Return the length squared of the quaternion
         * @remarks IDL: `float length2();`
         * @remarks C++: `btScalar length2() const;` (bullet/src/LinearMath/btQuaternion.h:319)
         */
        length2(): number;
        /** Return the length of the quaternion
         * @remarks IDL: `float length();`
         * @remarks C++: `btScalar length() const;` (bullet/src/LinearMath/btQuaternion.h:325)
         */
        length(): number;
        /** Return the dot product between this quaternion and another
         * @param q The other quaternion
         * @remarks IDL: `float dot([Ref] btQuaternion q);`
         * @remarks C++: `btScalar dot(const btQuaternion &) const;` (bullet/src/LinearMath/btQuaternion.h:292)
         */
        dot(q: btQuaternion): number;
        /** Return a normalized version of this quaternion
         * @remarks IDL: `btQuaternion normalized();`
         * @remarks C++: `btQuaternion normalized() const;` (bullet/src/LinearMath/btQuaternion.h:389)
         */
        normalized(): btQuaternion;
        /** Return the quaternion which is the result of Spherical Linear Interpolation between this and the other quaternion
         * @param q The other quaternion to interpolate with
         * @param t The ratio between this and q to interpolate.  If t = 0 the result is this, if t=1 the result is q.
         * Slerp interpolates assuming constant velocity.
         * @remarks IDL: `btQuaternion slerp([Const, Ref] btQuaternion q, float t);`
         * @remarks C++: `btQuaternion slerp(const btQuaternion &, const btScalar &) const;` (bullet/src/LinearMath/btQuaternion.h:527)
         */
        slerp(q: btQuaternion, t: number): btQuaternion;
        /** Return the axis of the rotation represented by this quaternion
         * @remarks IDL: `btVector3 getAxis();`
         * @remarks C++: `btVector3 getAxis() const;` (bullet/src/LinearMath/btQuaternion.h:435)
         */
        getAxis(): btVector3;
        /** Return the inverse of this quaternion
         * @remarks IDL: `btQuaternion inverse();`
         * @remarks C++: `btQuaternion inverse() const;` (bullet/src/LinearMath/btQuaternion.h:446)
         */
        inverse(): btQuaternion;
        /** Set the quaternion using Euler angles
         * @param yaw Angle around Y
         * @param pitch Angle around X
         * @param roll Angle around Z
         * @remarks IDL: `void setEuler(float yaw, float pitch, float roll);`
         * @remarks C++: `void setEuler(const btScalar &, const btScalar &, const btScalar &);` (bullet/src/LinearMath/btQuaternion.h:117)
         */
        setEuler(yaw: number, pitch: number, roll: number): void;
        /** @remarks IDL: `float getW();`
         * @remarks C++: `const btScalar & getW() const;` (bullet/src/LinearMath/btQuaternion.h:561)
         */
        getW(): number;
        /** @todo document this and it's use
         * @remarks IDL: `btQuaternion farthest([Const, Ref] btQuaternion qd);`
         * @remarks C++: `btQuaternion farthest(const btQuaternion &) const;` (bullet/src/LinearMath/btQuaternion.h:501)
         */
        farthest(qd: btQuaternion): btQuaternion;
        /** @todo document this and it's use
         * @remarks IDL: `btQuaternion nearest([Const, Ref] btQuaternion qd);`
         * @remarks C++: `btQuaternion nearest(const btQuaternion &) const;` (bullet/src/LinearMath/btQuaternion.h:512)
         */
        nearest(qd: btQuaternion): btQuaternion;
        /** Return the angle of rotation represented by this quaternion
         * @remarks IDL: `float getAngle();`
         * @remarks C++: `btScalar getAngle() const;` (bullet/src/LinearMath/btQuaternion.h:415)
         */
        getAngle(): number;
        /** Return the angle of rotation represented by this quaternion along the shortest path
         * @remarks IDL: `float getAngleShortestPath();`
         * @remarks C++: `btScalar getAngleShortestPath() const;` (bullet/src/LinearMath/btQuaternion.h:422)
         */
        getAngleShortestPath(): number;
        /** Return the ***half*** angle between this quaternion and the other
         * @param q The other quaternion
         * @remarks IDL: `float angle([Ref] btQuaternion q);`
         * @remarks C++: `btScalar angle(const btQuaternion &) const;` (bullet/src/LinearMath/btQuaternion.h:395)
         */
        angle(q: btQuaternion): number;
        /** Return the angle between this quaternion and the other along the shortest path
         * @param q The other quaternion
         * @remarks IDL: `float angleShortestPath([Ref] btQuaternion q);`
         * @remarks C++: `btScalar angleShortestPath(const btQuaternion &) const;` (bullet/src/LinearMath/btQuaternion.h:404)
         */
        angleShortestPath(q: btQuaternion): number;
        /** Return the sum of this quaternion and the other
         * @param q2 The other quaternion
         * @remarks IDL: `btQuaternion op_add([Ref] btQuaternion q);`
         * @remarks C++: `btQuaternion operator+(const btQuaternion &) const;` (bullet/src/LinearMath/btQuaternion.h:460)
         */
        op_add(q: btQuaternion): btQuaternion;
        /** Return the difference between this quaternion and the other
         * @param q2 The other quaternion
         * @remarks IDL: `btQuaternion op_sub([Ref] btQuaternion q);`
         * @remarks C++: `btQuaternion operator-(const btQuaternion &) const;` (bullet/src/LinearMath/btQuaternion.h:475)
         */
        op_sub(q: btQuaternion): btQuaternion;
        /** Return a scaled version of this quaternion
         * @param s The scale factor
         * @remarks IDL: `btQuaternion op_mul(float s);`
         * @remarks C++: `btQuaternion operator*(const btScalar &) const;` (bullet/src/LinearMath/btQuaternion.h:358)
         */
        op_mul(s: number): btQuaternion;
        /** @remarks IDL: `btQuaternion op_mulq([Ref] btQuaternion q);`
         */
        op_mulq(q: btQuaternion): btQuaternion;
        /** Return an inversely scaled versionof this quaternion
         * @param s The inverse scale factor
         * @remarks IDL: `btQuaternion op_div(float s);`
         * @remarks C++: `btQuaternion operator/(const btScalar &) const;` (bullet/src/LinearMath/btQuaternion.h:374)
         */
        op_div(s: number): btQuaternion;
    }
    /** The btMatrix3x3 class implements a 3x3 rotation matrix, to perform linear algebra in combination with btQuaternion, btTransform and btVector3.
     * Make sure to only include a pure orthogonal matrix without scaling.
     * @remarks IDL: `interface btMatrix3x3`
     * @remarks C++: `class btMatrix3x3` (bullet/src/LinearMath/btMatrix3x3.h:48)
     */
    class btMatrix3x3 {
        /** Set the matrix from euler angles YPR around ZYX axes
         * @param eulerX Roll about X axis
         * @param eulerY Pitch around Y axis
         * @param eulerZ Yaw aboud Z axis
         *
         * These angles are used to produce a rotation matrix. The euler
         * angles are applied in ZYX order. I.e a vector is first rotated
         * about X then Y and then Z
         * @remarks IDL: `void setEulerZYX(float ex, float ey, float ez);`
         * @remarks C++: `void setEulerZYX(btScalar, btScalar, btScalar);` (bullet/src/LinearMath/btMatrix3x3.h:298)
         */
        setEulerZYX(ex: number, ey: number, ez: number): void;
        /** Get the matrix represented as a quaternion
         * @param q The quaternion which will be set
         * @remarks IDL: `void getRotation([Ref] btQuaternion q);`
         * @remarks C++: `void getRotation(btQuaternion &) const;` (bullet/src/LinearMath/btMatrix3x3.h:400)
         */
        getRotation(q: btQuaternion): void;
        /** Get a row of the matrix as a vector
         *  @param i Row number 0 indexed
         * @remarks IDL: `btVector3 getRow(long y);`
         * @remarks C++: `const btVector3 & getRow(int) const;` (bullet/src/LinearMath/btMatrix3x3.h:142)
         */
        getRow(y: number): btVector3;
        /** Get a column of the matrix as a vector
         *  @param i Column number 0 indexed
         * @remarks IDL: `btVector3 getColumn(long i);`
         * @remarks C++: `btVector3 getColumn(int) const;` (bullet/src/LinearMath/btMatrix3x3.h:134)
         */
        getColumn(i: number): btVector3;
        /** Set the matrix from a quaternion
         *  @param q The Quaternion to match
         * @remarks IDL: `void setRotation([Const, Ref] btQuaternion q);`
         * @remarks C++: `void setRotation(const btQuaternion &);` (bullet/src/LinearMath/btMatrix3x3.h:209)
         */
        setRotation(q: btQuaternion): void;
        /** Return the determinant of the matrix
         * @remarks IDL: `float determinant();`
         * @remarks C++: `btScalar determinant() const;` (bullet/src/LinearMath/btMatrix3x3.h:603)
         */
        determinant(): number;
        /** Return the transpose of the matrix
         * @remarks IDL: `btMatrix3x3 transpose();`
         * @remarks C++: `btMatrix3x3 transpose() const;` (bullet/src/LinearMath/btMatrix3x3.h:609)
         */
        transpose(): btMatrix3x3;
        /** Return the inverse of the matrix
         * @remarks IDL: `btMatrix3x3 inverse();`
         * @remarks C++: `btMatrix3x3 inverse() const;` (bullet/src/LinearMath/btMatrix3x3.h:611)
         */
        inverse(): btMatrix3x3;
    }
    /** The btTransform class supports rigid transforms with only translation and rotation and no scaling/shear.
     * It can be used in combination with btVector3, btQuaternion and btMatrix3x3 linear algebra classes.
     * @remarks IDL: `interface btTransform`
     * @remarks C++: `class btTransform` (bullet/src/LinearMath/btTransform.h:34)
     */
    class btTransform {
        constructor();
        constructor(q: btQuaternion, v: btVector3);
        /** Set this transformation to the identity
         * @remarks IDL: `void setIdentity();`
         * @remarks C++: `void setIdentity();` (bullet/src/LinearMath/btTransform.h:172)
         */
        setIdentity(): void;
        /** Set the translational element
         * @param origin The vector to set the translation to
         * @remarks IDL: `void setOrigin([Ref] btVector3 origin);`
         * @remarks C++: `void setOrigin(const btVector3 &);` (bullet/src/LinearMath/btTransform.h:150)
         */
        setOrigin(origin: btVector3): void;
        /** Set the rotational element by btQuaternion
         * @remarks IDL: `void setRotation([Ref] btQuaternion rotation);`
         * @remarks C++: `void setRotation(const btQuaternion &);` (bullet/src/LinearMath/btTransform.h:165)
         */
        setRotation(rotation: btQuaternion): void;
        /** Return the origin vector translation
         * @remarks IDL: `btVector3 getOrigin();`
         * @remarks C++: `btVector3 & getOrigin();` (bullet/src/LinearMath/btTransform.h:117)
         */
        getOrigin(): btVector3;
        /** Return a quaternion representing the rotation
         * @remarks IDL: `btQuaternion getRotation();`
         * @remarks C++: `btQuaternion getRotation() const;` (bullet/src/LinearMath/btTransform.h:122)
         */
        getRotation(): btQuaternion;
        /** Return the basis matrix for the rotation
         * @remarks IDL: `btMatrix3x3 getBasis();`
         * @remarks C++: `btMatrix3x3 & getBasis();` (bullet/src/LinearMath/btTransform.h:112)
         */
        getBasis(): btMatrix3x3;
        /** Set from an array
         * @param m A pointer to a 15 element array (12 rotation(row major padded on the right by 1), and 3 translation
         * @remarks IDL: `void setFromOpenGLMatrix(float[] m);`
         * @remarks C++: `void setFromOpenGLMatrix(const btScalar *);` (bullet/src/LinearMath/btTransform.h:131)
         */
        setFromOpenGLMatrix(m: ReadonlyArray<number>): void;
        /** Fill an array representation
         * @param m A pointer to a 15 element array (12 rotation(row major padded on the right by 1), and 3 translation
         * @remarks IDL: `void getOpenGLMatrix(float[] m);`
         * @remarks C++: `void getOpenGLMatrix(btScalar *) const;` (bullet/src/LinearMath/btTransform.h:139)
         */
        getOpenGLMatrix(m: ReadonlyArray<number>): void;
        /** Set the rotational element by btMatrix3x3
         * @remarks IDL: `void setBasis([Const, Ref] btMatrix3x3 basis);`
         * @remarks C++: `void setBasis(const btMatrix3x3 &);` (bullet/src/LinearMath/btTransform.h:159)
         */
        setBasis(basis: btMatrix3x3): void;
        /** Set the current transform as the value of the product of two transforms
         * @param t1 Transform 1
         * @param t2 Transform 2
         * This = Transform1 * Transform2
         * @remarks IDL: `void mult([Const, Ref] btTransform t1, [Const, Ref] btTransform t2);`
         * @remarks C++: `void mult(const btTransform &, const btTransform &);` (bullet/src/LinearMath/btTransform.h:81)
         */
        mult(t1: btTransform, t2: btTransform): void;
        /** Return the inverse of this transform times the other transform
         * @param t The other transform
         * return this.inverse() * the other
         * @remarks IDL: `btTransform inverseTimes([Const, Ref] btTransform t);`
         * @remarks C++: `btTransform inverseTimes(const btTransform &) const;` (bullet/src/LinearMath/btTransform.h:197)
         */
        inverseTimes(t: btTransform): btTransform;
        /** Return the inverse of this transform
         * @remarks IDL: `btTransform inverse();`
         * @remarks C++: `btTransform inverse() const;` (bullet/src/LinearMath/btTransform.h:188)
         */
        inverse(): btTransform;
        /** @remarks IDL: `btVector3 invXform([Const, Ref] btVector3 inVec);`
         * @remarks C++: `btVector3 invXform(const btVector3 &) const;` (bullet/src/LinearMath/btTransform.h:155)
         */
        invXform(inVec: btVector3): btVector3;
        /** Return the transform of the vector
         * @remarks IDL: `btTransform op_mul([Ref] btTransform t);`
         * @remarks C++: `btVector3 operator*(const btVector3 &) const;` (bullet/src/LinearMath/btTransform.h:100)
         */
        op_mul(t: btTransform): btTransform;
    }
    /** The btMotionState interface class allows the dynamics world to synchronize and interpolate the updated world transforms with graphics
     * For optimizations, potentially only moving objects get synchronized (using setWorldPosition/setWorldOrientation)
     * @remarks IDL: `interface btMotionState`
     * @remarks C++: `class btMotionState` (bullet/src/LinearMath/btMotionState.h:23)
     */
    class btMotionState {
        /** @remarks IDL: `void getWorldTransform([Ref] btTransform worldTrans);`
         * @remarks C++: `void getWorldTransform(btTransform &) const;` (bullet/src/LinearMath/btMotionState.h:32)
         */
        getWorldTransform(worldTrans: btTransform): void;
        /** Bullet only calls the update of worldtransform for active objects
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
    /** btCollisionObject can be used to manage collision detection objects.
     * btCollisionObject maintains all information that is needed for a collision detection: Shape, Transform and AABB proxy.
     * They can be added to the btCollisionWorld.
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
    /** RayResultCallback is used to report new raycast results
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
        /** @BP Mod - Custom flags, currently used to enable backface culling on tri-meshes, see btRaycastCallback.h. Apply any of the EFlags defined there on m_flags here to invoke.
         * @remarks IDL: `attribute unsigned long m_flags;`
         * @remarks C++: `unsigned int m_flags;` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:211)
         */
        m_flags: number;
    }
    class ConcreteRayResultCallback {
        constructor();
        addSingleResult(rayResult: LocalRayResult, normalInWorldSpace: boolean): number;
    }
    /** RayResultCallback is used to report new raycast results
     * @remarks IDL: `interface ClosestRayResultCallback`
     * @remarks C++: `class ClosestRayResultCallback` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:242)
     */
    class ClosestRayResultCallback extends RayResultCallback {
        constructor(from: btVector3, to: btVector3);
        get_m_rayFromWorld(): btVector3;
        set_m_rayFromWorld(m_rayFromWorld: btVector3): void;
        /** used to calculate hitPointWorld from hitFraction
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
    /** RayResultCallback is used to report new raycast results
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
        /** used to calculate hitPointWorld from hitFraction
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
    /** ManifoldContactPoint collects and maintains persistent contactpoints.
     * used to improve stability and performance of rigidbody dynamics response.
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
        /** this returns the most recent applied impulse, to satisfy contact constraints by the constraint solver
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
        /** m_positionWorldOnA is redundant information, see getPositionWorldOnA(), but for clarity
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
        get_m_userPersistentData(): any;
        set_m_userPersistentData(m_userPersistentData: any): void;
        /** @remarks IDL: `attribute any m_userPersistentData;`
         * @remarks C++: `void * m_userPersistentData;` (bullet/src/BulletCollision/NarrowPhaseCollision/btManifoldPoint.h:103)
         */
        m_userPersistentData: any;
    }
    /** ContactResultCallback is used to report contact points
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
    /** LocalShapeInfo gives extra information for complex shapes
     * Currently, only btTriangleMeshShape is available, so it just contains triangleIndex and subpart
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
    /** RayResultCallback is used to report new raycast results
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
    /** RayResultCallback is used to report new raycast results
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
        /** used to calculate hitPointWorld from hitFraction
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
    /** RayResultCallback is used to report new raycast results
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
    /** The btCollisionShape class provides an interface for collision shapes that can be shared among btCollisionObjects.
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
        /** getAngularMotionDisc returns the maximus radius needed for Conservative Advancement to handle time-of-impact with rotations.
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
        /** isInfinite is used to catch simulation error (aabb check)
         * @remarks IDL: `boolean isInfinite();`
         * @remarks C++: `bool isInfinite() const;` (bullet/src/BulletCollision/CollisionShapes/btCollisionShape.h:95)
         */
        isInfinite(): boolean;
        /** @remarks IDL: `long getShapeType();`
         * @remarks C++: `int getShapeType() const;` (bullet/src/BulletCollision/CollisionShapes/btCollisionShape.h:111)
         */
        getShapeType(): number;
        /** debugging support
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
        /** getAabb returns the axis aligned bounding box in the coordinate frame of the given transform t.
         * @remarks IDL: `void getAabb([Const, Ref] btTransform t, [Ref] btVector3 aabbMin, [Ref] btVector3 aabbMax);`
         * @remarks C++: `void getAabb(const btTransform &, btVector3 &, btVector3 &) const;` (bullet/src/BulletCollision/CollisionShapes/btCollisionShape.h:46)
         */
        getAabb(t: btTransform, aabbMin: btVector3, aabbMax: btVector3): void;
    }
    /** The btConvexShape is an abstract shape interface, implemented by all convex shapes such as btBoxShape, btConvexHullShape etc.
     * It describes general convex shapes using the localGetSupportingVertex interface, used by collision detectors such as btGjkPairDetector.
     * @remarks IDL: `interface btConvexShape`
     * @remarks C++: `class btConvexShape` (bullet/src/BulletCollision/CollisionShapes/btConvexShape.h:31)
     */
    class btConvexShape extends btCollisionShape {
    }
    /** The btConvexTriangleMeshShape is a convex hull of a triangle mesh, but the performance is not as good as btConvexHullShape.
     * A small benefit of this class is that it uses the btStridingMeshInterface, so you can avoid the duplication of the triangle mesh data. Nevertheless, most users should use the much better performing btConvexHullShape instead.
     * @remarks IDL: `interface btConvexTriangleMeshShape`
     * @remarks C++: `class btConvexTriangleMeshShape` (bullet/src/BulletCollision/CollisionShapes/btConvexTriangleMeshShape.h:25)
     */
    class btConvexTriangleMeshShape extends btConvexShape {
        constructor(meshInterface: btStridingMeshInterface, calcAabb?: boolean);
    }
    /** The btBoxShape is a box primitive around the origin, its sides axis aligned with length specified by half extents, in local shape coordinates. When used as part of a btCollisionObject or btRigidBody it will be an oriented box in world space.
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
    /** The btCapsuleShape represents a capsule around the Y axis, there is also the btCapsuleShapeX aligned around the X axis and btCapsuleShapeZ around the Z axis.
     * The total height is height+2*radius, so the height is just the height between the center of each 'sphere' of the capsule caps.
     * The btCapsuleShape is a convex hull of two spheres. The btMultiSphereShape is a more general collision shape that takes the convex hull of multiple sphere, so it can also represent a capsule when just using two spheres.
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
    /** btCapsuleShapeX represents a capsule around the Z axis
     * the total height is height+2*radius, so the height is just the height between the center of each 'sphere' of the capsule caps.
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
    /** btCapsuleShapeZ represents a capsule around the Z axis
     * the total height is height+2*radius, so the height is just the height between the center of each 'sphere' of the capsule caps.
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
    /** The btCylinderShape class implements a cylinder shape primitive, centered around the origin. Its central axis aligned with the Y axis. btCylinderShapeX is aligned with the X axis and btCylinderShapeZ around the Z axis.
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
    /** The btCylinderShape class implements a cylinder shape primitive, centered around the origin. Its central axis aligned with the Y axis. btCylinderShapeX is aligned with the X axis and btCylinderShapeZ around the Z axis.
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
    /** The btCylinderShape class implements a cylinder shape primitive, centered around the origin. Its central axis aligned with the Y axis. btCylinderShapeX is aligned with the X axis and btCylinderShapeZ around the Z axis.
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
    /** The btSphereShape implements an implicit sphere, centered around a local origin with radius.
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
    /** The btMultiSphereShape represents the convex hull of a collection of spheres. You can create special capsules or other smooth volumes.
     * It is possible to animate the spheres for deformation, but call 'recalcLocalAabb' after changing any sphere position/radius
     * @remarks IDL: `interface btMultiSphereShape`
     * @remarks C++: `class btMultiSphereShape` (bullet/src/BulletCollision/CollisionShapes/btMultiSphereShape.h:28)
     */
    class btMultiSphereShape extends btCollisionShape {
        constructor(positions: btVector3, radii: ReadonlyArray<number>, numPoints: number);
    }
    /** The btConeShape implements a cone shape primitive, centered around the origin and aligned with the Y axis. The btConeShapeX is aligned around the X axis and btConeShapeZ around the Z axis.
     * @remarks IDL: `interface btConeShape`
     * @remarks C++: `class btConeShape` (bullet/src/BulletCollision/CollisionShapes/btConeShape.h:23)
     */
    class btConeShape extends btCollisionShape {
        constructor(radius: number, height: number);
    }
    /** btConeShape implements a Cone shape, around the X axis
     * @remarks IDL: `interface btConeShapeX`
     * @remarks C++: `class btConeShapeX` (bullet/src/BulletCollision/CollisionShapes/btConeShape.h:104)
     */
    class btConeShapeX extends btConeShape {
        constructor(radius: number, height: number);
    }
    /** btConeShapeZ implements a Cone shape, around the Z axis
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
    /** The btConvexHullShape implements an implicit convex hull of an array of vertices.
     * Bullet provides a general and fast collision detector for convex shapes based on GJK and EPA using localGetSupportingVertex.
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
        /** optional method mainly used to generate multiple contact points by clipping polyhedral features (faces/edges)
         * experimental/work-in-progress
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
    /** The btShapeHull class takes a btConvexShape, builds a simplified convex hull using btConvexHull and provides triangle indices and vertices.
     * It can be useful for to simplify a complex convex object and for visualization of a non-polyhedral convex object.
     * It approximates the convex hull using the supporting vertex of 42 directions.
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
    /** The btCompoundShape allows to store multiple other btCollisionShapes
     * This allows for moving concave collision objects. This is more general then the static concave btBvhTriangleMeshShape.
     * It has an (optional) dynamic aabb tree to accelerate early rejection tests.
     * @todo: This aabb tree can also be use to speed up ray tests on btCompoundShape, see http://code.google.com/p/bullet/issues/detail?id=25
     * Currently, removal of child shapes is only supported when disabling the aabb tree (pass 'false' in the constructor of btCompoundShape)
     * @remarks IDL: `interface btCompoundShape`
     * @remarks C++: `class btCompoundShape` (bullet/src/BulletCollision/CollisionShapes/btCompoundShape.h:54)
     */
    class btCompoundShape extends btCollisionShape {
        constructor(enableDynamicAabbTree?: boolean);
        /** @remarks IDL: `void addChildShape([Const, Ref] btTransform localTransform, btCollisionShape shape);`
         * @remarks C++: `void addChildShape(const btTransform &, btCollisionShape *);` (bullet/src/BulletCollision/CollisionShapes/btCompoundShape.h:77)
         */
        addChildShape(localTransform: btTransform, shape: btCollisionShape): void;
        /** Remove all children shapes that contain the specified shape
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
        /** set a new transform for a child, and update internal data structures (local aabb and dynamic tree)
         * @remarks IDL: `void updateChildTransform(long childIndex, [Const, Ref] btTransform newChildTransform, optional boolean shouldRecalculateLocalAabb);`
         * @remarks C++: `void updateChildTransform(int, const btTransform &, bool);` (bullet/src/BulletCollision/CollisionShapes/btCompoundShape.h:109)
         */
        updateChildTransform(childIndex: number, newChildTransform: btTransform, shouldRecalculateLocalAabb?: boolean): void;
        /** @remarks IDL: `btTransform getChildTransform(long index);`
         * @remarks C++: `btTransform & getChildTransform(int);` (bullet/src/BulletCollision/CollisionShapes/btCompoundShape.h:99)
         */
        getChildTransform(index: number): btTransform;
        /** Re-calculate the local Aabb. Is called at the end of removeChildShapes.
         * 	Use this yourself if you modify the children or their transforms.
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
    /** The btStridingMeshInterface is the interface class for high performance generic access to triangle meshes, used in combination with btBvhTriangleMeshShape and some other collision shapes.
     * Using index striding of 3*sizeof(integer) it can use triangle arrays, using index striding of 1*sizeof(integer) it can handle triangle strips.
     * It allows for sharing graphics and collision meshes. Also it provides locking/unlocking of graphics meshes that are in gpu memory.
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
    /** The btTriangleMesh class is a convenience class derived from btTriangleIndexVertexArray, that provides storage for a concave triangle mesh. It can be used as data for the btBvhTriangleMeshShape.
     * It allows either 32bit or 16bit indices, and 4 (x-y-z-w) or 3 (x-y-z) component vertices.
     * If you want to share triangle/index data between graphics mesh and collision mesh (btBvhTriangleMeshShape), you can directly use btTriangleIndexVertexArray or derive your own class from btStridingMeshInterface.
     * Performance of btTriangleMesh and btTriangleIndexVertexArray used in a btBvhTriangleMeshShape is the same.
     * @remarks IDL: `interface btTriangleMesh`
     * @remarks C++: `class btTriangleMesh` (bullet/src/BulletCollision/CollisionShapes/btTriangleMesh.h:27)
     */
    class btTriangleMesh extends btStridingMeshInterface {
        constructor(use32bitIndices?: boolean, use4componentVertices?: boolean);
        /** By default addTriangle won't search for duplicate vertices, because the search is very slow for large triangle meshes.
         * In general it is better to directly use btTriangleIndexVertexArray instead.
         * @remarks IDL: `void addTriangle([Const, Ref] btVector3 vertex0, [Const, Ref] btVector3 vertex1, [Const, Ref] btVector3 vertex2, optional boolean removeDuplicateVertices);`
         * @remarks C++: `void addTriangle(const btVector3 &, const btVector3 &, const btVector3 &, bool);` (bullet/src/BulletCollision/CollisionShapes/btTriangleMesh.h:54)
         */
        addTriangle(vertex0: btVector3, vertex1: btVector3, vertex2: btVector3, removeDuplicateVertices?: boolean): void;
        /** findOrAddVertex is an internal method, use addTriangle instead
         * @remarks IDL: `long findOrAddVertex([Const, Ref] btVector3 vertex, boolean removeDuplicateVertices);`
         * @remarks C++: `int findOrAddVertex(const btVector3 &, bool);` (bullet/src/BulletCollision/CollisionShapes/btTriangleMesh.h:62)
         */
        findOrAddVertex(vertex: btVector3, removeDuplicateVertices: boolean): number;
        /** addIndex is an internal method, use addTriangle instead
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
    /** The btConcaveShape class provides an interface for non-moving (static) concave shapes.
     * It has been implemented by the btStaticPlaneShape, btBvhTriangleMeshShape and btHeightfieldTerrainShape.
     * @remarks IDL: `interface btConcaveShape`
     * @remarks C++: `class btConcaveShape` (bullet/src/BulletCollision/CollisionShapes/btConcaveShape.h:36)
     */
    class btConcaveShape extends btCollisionShape {
    }
    /** The btEmptyShape is a collision shape without actual collision detection shape, so most users should ignore this class.
     * It can be replaced by another shape during runtime, but the inertia tensor should be recomputed.
     * @remarks IDL: `interface btEmptyShape`
     * @remarks C++: `class btEmptyShape` (bullet/src/BulletCollision/CollisionShapes/btEmptyShape.h:31)
     */
    class btEmptyShape extends btConcaveShape {
        constructor();
    }
    /** The btStaticPlaneShape simulates an infinite non-moving (static) collision plane.
     * @remarks IDL: `interface btStaticPlaneShape`
     * @remarks C++: `class btStaticPlaneShape` (bullet/src/BulletCollision/CollisionShapes/btStaticPlaneShape.h:23)
     */
    class btStaticPlaneShape extends btConcaveShape {
        constructor(planeNormal: btVector3, planeConstant: number);
    }
    /** The btTriangleMeshShape is an internal concave triangle mesh interface. Don't use this class directly, use btBvhTriangleMeshShape instead.
     * @remarks IDL: `interface btTriangleMeshShape`
     * @remarks C++: `class btTriangleMeshShape` (bullet/src/BulletCollision/CollisionShapes/btTriangleMeshShape.h:24)
     */
    class btTriangleMeshShape extends btConcaveShape {
    }
    /** The btBvhTriangleMeshShape is a static-triangle mesh shape, it can only be used for fixed/non-moving objects.
     * If you required moving concave triangle meshes, it is recommended to perform convex decomposition
     * using HACD, see Bullet/Demos/ConvexDecompositionDemo.
     * Alternatively, you can use btGimpactMeshShape for moving concave triangle meshes.
     * btBvhTriangleMeshShape has several optimizations, such as bounding volume hierarchy and
     * cache friendly traversal for PlayStation 3 Cell SPU.
     * It is recommended to enable useQuantizedAabbCompression for better memory usage.
     * It takes a triangle mesh as input, for example a btTriangleMesh or btTriangleIndexVertexArray. The btBvhTriangleMeshShape class allows for triangle mesh deformations by a refit or partialRefit method.
     * Instead of building the bounding volume hierarchy acceleration structure, it is also possible to serialize (save) and deserialize (load) the structure from disk.
     * See Demos\ConcaveDemo\ConcavePhysicsDemo.cpp for an example.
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
        /** for a fast incremental refit of parts of the tree. Note: the entire AABB of the tree will become more conservative, it never shrinks
         * @remarks IDL: `void partialRefitTree([Const, Ref] btVector3 aabbMin, [Const, Ref] btVector3 aabbMax);`
         * @remarks C++: `void partialRefitTree(const btVector3 &, const btVector3 &);` (bullet/src/BulletCollision/CollisionShapes/btBvhTriangleMeshShape.h:71)
         */
        partialRefitTree(aabbMin: btVector3, aabbMax: btVector3): void;
    }
    /** The btScaledBvhTriangleMeshShape allows to instance a scaled version of an existing btBvhTriangleMeshShape.
     * Note that each btBvhTriangleMeshShape still can have its own local scaling, independent from this btScaledBvhTriangleMeshShape 'localScaling'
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
    /** The btConcaveShape class provides an interface for non-moving (static) concave shapes.
     * It has been implemented by the btStaticPlaneShape, btBvhTriangleMeshShape and btHeightfieldTerrainShape.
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
    /** ! Axis aligned box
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
    /** ! Helper class for colliding Bullet Triangle Shapes
     *
     * This class implements a better getAabb method than the previous btTriangleShape class
     * @remarks IDL: `interface btTriangleShapeEx`
     * @remarks C++: `class btTriangleShapeEx` (bullet/src/BulletCollision/Gimpact/btTriangleShapeEx.h:135)
     */
    class btTriangleShapeEx {
        constructor(p1: btVector3, p2: btVector3, p3: btVector3);
        /** getAabb's default implementation is brute force, expected derived classes to implement a fast dedicated version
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
    /** ! Prototype Base class for primitive classification
     *
     * This class is a wrapper for primitive collections.
     * This tells relevant info for the Bounding Box set classes, which take care of space classification.
     * This class can manage Compound shapes and trimeshes, and if it is managing trimesh then the  Hierarchy Bounding Box classes will take advantage of primitive Vs Box overlapping tests for getting optimal results and less Per Box compairisons.
     * @remarks IDL: `interface btPrimitiveManagerBase`
     * @remarks C++: `class btPrimitiveManagerBase` (bullet/src/BulletCollision/Gimpact/btGImpactBvh.h:230)
     */
    class btPrimitiveManagerBase {
        /** ! determines if this manager consist on only triangles, which special case will be optimized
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
        /** ! retrieves only the points of the triangle, and the collision margin
         * @remarks IDL: `void get_primitive_triangle(long prim_index, [Ref] btPrimitiveTriangle triangle);`
         * @remarks C++: `void get_primitive_triangle(int, btPrimitiveTriangle &) const;` (bullet/src/BulletCollision/Gimpact/btGImpactBvh.h:241)
         */
        get_primitive_triangle(prim_index: number, triangle: btPrimitiveTriangle): void;
    }
    type eGIMPACT_SHAPE_TYPE = "CONST_GIMPACT_COMPOUND_SHAPE" | "CONST_GIMPACT_TRIMESH_SHAPE_PART" | "CONST_GIMPACT_TRIMESH_SHAPE";
    /** ! Helper class for tetrahedrons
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
    /** ! Base class for gimpact shapes
     * @remarks IDL: `interface btGImpactShapeInterface`
     * @remarks C++: `class btGImpactShapeInterface` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:79)
     */
    class btGImpactShapeInterface extends btConcaveShape {
        /** ! performs refit operation
         *
         * 	Updates the entire Box set of this shape.
         * 	\pre postUpdate() must be called for attemps to calculating the box set, else this function
         * 		will does nothing.
         * 	\post if m_needs_update == true, then it calls calcLocalAABB();
         * @remarks IDL: `void updateBound();`
         * @remarks C++: `void updateBound();` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:123)
         */
        updateBound(): void;
        /** ! Tells to this object that is needed to refit the box set
         * @remarks IDL: `void postUpdate();`
         * @remarks C++: `void postUpdate();` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:143)
         */
        postUpdate(): void;
        /** @remarks IDL: `long getShapeType();`
         * @remarks C++: `int getShapeType() const;` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:155)
         */
        getShapeType(): number;
        /** debugging support
         * @remarks IDL: `DOMString getName();`
         * @remarks C++: `const char * getName() const;` (bullet/src/BulletCollision/CollisionShapes/btCollisionShape.h:107)
         */
        getName(): string;
        /** ! Base method for determinig which kind of GIMPACT shape we get
         * @remarks IDL: `eGIMPACT_SHAPE_TYPE getGImpactShapeType();`
         * @remarks C++: `eGIMPACT_SHAPE_TYPE getGImpactShapeType() const;` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:193)
         */
        getGImpactShapeType(): eGIMPACT_SHAPE_TYPE;
        /** ! Obtains the primitive manager
         * @remarks IDL: `btPrimitiveManagerBase getPrimitiveManager();`
         * @remarks C++: `const btPrimitiveManagerBase * getPrimitiveManager() const;` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:209)
         */
        getPrimitiveManager(): btPrimitiveManagerBase;
        /** ! Gets the number of children
         * @remarks IDL: `long getNumChildShapes();`
         * @remarks C++: `int getNumChildShapes() const;` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:213)
         */
        getNumChildShapes(): number;
        /** ! if true, then its children must get transforms.
         * @remarks IDL: `boolean childrenHasTransform();`
         * @remarks C++: `bool childrenHasTransform() const;` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:216)
         */
        childrenHasTransform(): boolean;
        /** ! Determines if this shape has triangles
         * @remarks IDL: `boolean needsRetrieveTriangles();`
         * @remarks C++: `bool needsRetrieveTriangles() const;` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:219)
         */
        needsRetrieveTriangles(): boolean;
        /** ! Determines if this shape has tetrahedrons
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
        /** ! Gets the children
         * @remarks IDL: `btCollisionShape getChildShape(long index);`
         * @remarks C++: `btCollisionShape * getChildShape(int);` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:259)
         */
        getChildShape(index: number): btCollisionShape;
        /** ! Gets the children transform
         * @remarks IDL: `btTransform getChildTransform(long index);`
         * @remarks C++: `btTransform getChildTransform(int) const;` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:266)
         */
        getChildTransform(index: number): btTransform;
        /** ! Sets the children transform
         *
         * 	\post You must call updateBound() for update the box set.
         * @remarks IDL: `void setChildTransform(long index, [Const, Ref] btTransform transform);`
         * @remarks C++: `void setChildTransform(int, const btTransform &);` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:272)
         */
        setChildTransform(index: number, transform: btTransform): void;
    }
    /** ! compound primitive manager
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
        /** ! retrieves only the points of the triangle, and the collision margin
         * @remarks IDL: `void get_primitive_triangle(long prim_index, [Ref] btPrimitiveTriangle triangle);`
         * @remarks C++: `void get_primitive_triangle(int, btPrimitiveTriangle &) const;` (bullet/src/BulletCollision/Gimpact/btGImpactBvh.h:241)
         */
        get_primitive_triangle(prim_index: number, triangle: btPrimitiveTriangle): void;
    }
    /** ! btGImpactCompoundShape allows to handle multiple btCollisionShape objects at once
     *
     * This class only can manage Convex subshapes
     * @remarks IDL: `interface btGImpactCompoundShape`
     * @remarks C++: `class btGImpactCompoundShape` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:310)
     */
    class btGImpactCompoundShape extends btGImpactShapeInterface {
        constructor(children_has_transform?: boolean);
        /** ! if true, then its children must get transforms.
         * @remarks IDL: `boolean childrenHasTransform();`
         * @remarks C++: `bool childrenHasTransform() const;` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:393)
         */
        childrenHasTransform(): boolean;
        /** ! Obtains the primitive manager
         * @remarks IDL: `btPrimitiveManagerBase getPrimitiveManager();`
         * @remarks C++: `const btPrimitiveManagerBase * getPrimitiveManager() const;` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:401)
         */
        getPrimitiveManager(): btPrimitiveManagerBase;
        /** ! Obtains the compopund primitive manager
         * @remarks IDL: `CompoundPrimitiveManager getCompoundPrimitiveManager();`
         * @remarks C++: `CompoundPrimitiveManager * getCompoundPrimitiveManager();` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:407)
         */
        getCompoundPrimitiveManager(): CompoundPrimitiveManager;
        /** ! Gets the number of children
         * @remarks IDL: `long getNumChildShapes();`
         * @remarks C++: `int getNumChildShapes() const;` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:413)
         */
        getNumChildShapes(): number;
        /** ! Use this method for adding children. Only Convex shapes are allowed.
         * @remarks IDL: `void addChildShape([ Const, Ref ] btTransform localTransform, btCollisionShape shape);`
         * @remarks C++: `void addChildShape(const btTransform &, btCollisionShape *);` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:420)
         */
        addChildShape(localTransform: btTransform, shape: btCollisionShape): void;
        /** ! Gets the children
         * @remarks IDL: `btCollisionShape getChildShape(long index);`
         * @remarks C++: `btCollisionShape * getChildShape(int);` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:435)
         */
        getChildShape(index: number): btCollisionShape;
        /** ! Retrieves the bound from a child
         * @remarks IDL: `void getChildAabb(long child_index, [ Const, Ref ] btTransform t, [Ref] btVector3 aabbMin, [Ref] btVector3 aabbMax);`
         * @remarks C++: `void getChildAabb(int, const btTransform &, btVector3 &, btVector3 &) const;` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:449)
         */
        getChildAabb(child_index: number, t: btTransform, aabbMin: btVector3, aabbMax: btVector3): void;
        /** ! Gets the children transform
         * @remarks IDL: `btTransform	getChildTransform(long index);`
         * @remarks C++: `btTransform getChildTransform(int) const;` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:464)
         */
        getChildTransform(index: number): btTransform;
        /** ! Sets the children transform
         *
         * 	\post You must call updateBound() for update the box set.
         * @remarks IDL: `void setChildTransform(long index, [ Const, Ref ] btTransform transform);`
         * @remarks C++: `void setChildTransform(int, const btTransform &);` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:474)
         */
        setChildTransform(index: number, transform: btTransform): void;
        /** ! Calculates the exact inertia tensor for this shape
         * @remarks IDL: `void calculateLocalInertia(float mass, [Ref] btVector3 inertia);`
         * @remarks C++: `void calculateLocalInertia(btScalar, btVector3 &) const;` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:508)
         */
        calculateLocalInertia(mass: number, inertia: btVector3): void;
        /** debugging support
         * @remarks IDL: `DOMString getName();`
         * @remarks C++: `const char * getName() const;` (bullet/src/BulletCollision/CollisionShapes/btCollisionShape.h:107)
         */
        getName(): string;
        /** ! Base method for determinig which kind of GIMPACT shape we get
         * @remarks IDL: `eGIMPACT_SHAPE_TYPE getGImpactShapeType();`
         * @remarks C++: `eGIMPACT_SHAPE_TYPE getGImpactShapeType() const;` (bullet/src/BulletCollision/Gimpact/btGImpactShape.h:193)
         */
        getGImpactShapeType(): eGIMPACT_SHAPE_TYPE;
    }
    /** ! Trimesh primitive manager
     *
     * 	Manages the info from btStridingMeshInterface object and controls the Lock/Unlock mechanism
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
        /** ! determines if this manager consist on only triangles, which special case will be optimized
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
    /** ! This class manages a sub part of a mesh supplied by the btStridingMeshInterface interface.
     *
     * - Simply create this shape by passing the btStridingMeshInterface to the constructor btGImpactMeshShapePart, then you must call updateBound() after creating the mesh
     * - When making operations with this shape, you must call <b>lock</b> before accessing to the trimesh primitives, and then call <b>unlock</b>
     * - You can handle deformable meshes with this shape, by calling postUpdate() every time when changing the mesh vertices.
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
    /** ! This class manages a mesh supplied by the btStridingMeshInterface interface.
     *
     * Set of btGImpactMeshShapePart parts
     * - Simply create this shape by passing the btStridingMeshInterface to the constructor btGImpactMeshShape, then you must call updateBound() after creating the mesh
     *
     * - You can handle deformable meshes with this shape, by calling postUpdate() every time when changing the mesh vertices.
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
    /** btCollisionAlgorithm is an collision interface that is compatible with the Broadphase and btDispatcher.
     * It is persistent over frames
     * @remarks IDL: `interface btCollisionAlgorithm`
     * @remarks C++: `class btCollisionAlgorithm` (bullet/src/BulletCollision/BroadphaseCollision/btCollisionAlgorithm.h:55)
     */
    class btCollisionAlgorithm {
    }
    /** This class is not enabled yet (work-in-progress) to more aggressively activate objects.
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
    /** btCollisionConfiguration allows to configure Bullet collision detection
     * stack allocator, pool memory allocators
     * @todo: describe the meaning
     * @remarks IDL: `interface btDefaultCollisionConfiguration`
     * @remarks C++: `class btDefaultCollisionConfiguration` (bullet/src/BulletCollision/CollisionDispatch/btDefaultCollisionConfiguration.h:48)
     */
    class btDefaultCollisionConfiguration {
        constructor(info?: btDefaultCollisionConstructionInfo);
    }
    /** btPersistentManifold is a contact point cache, it stays persistent as long as objects are overlapping in the broadphase.
     * Those contact points are created by the collision narrow phase.
     * The cache can be empty, or hold 1,2,3 or 4 points. Some collision algorithms (GJK) might only add one point at a time.
     * updates/refreshes old contact points, and throw them away if necessary (distance becomes too large)
     * reduces the cache to 4 points, when more then 4 points are added, using following rules:
     * the contact point with deepest penetration is always kept, and it tries to maximuze the area covered by the points
     * note that some pairs of objects might have more then one contact manifold.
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
    /** The btDispatcher interface class can be used in combination with broadphase to dispatch calculations for overlapping pairs.
     * For example for pairwise collision detection, calculating contact points stored in btPersistentManifold or user callbacks (game logic).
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
    /** btCollisionDispatcher supports algorithms that handle ConvexConvex and ConvexConcave collision pairs.
     * Time of Impact, Closest Points and Penetration Depth.
     * @remarks IDL: `interface btCollisionDispatcher`
     * @remarks C++: `class btCollisionDispatcher` (bullet/src/BulletCollision/CollisionDispatch/btCollisionDispatcher.h:36)
     */
    class btCollisionDispatcher extends btDispatcher {
        constructor(conf: btDefaultCollisionConfiguration);
    }
    /** The btOverlappingPairCallback class is an additional optional broadphase user callback for adding/removing overlapping pairs, similar interface to btOverlappingPairCache.
     * @remarks IDL: `interface btOverlappingPairCallback`
     * @remarks C++: `class btOverlappingPairCallback` (bullet/src/BulletCollision/BroadphaseCollision/btOverlappingPairCallback.h:24)
     */
    class btOverlappingPairCallback {
    }
    /** The btOverlappingPairCache provides an interface for overlapping pair management (add, remove, storage), used by the btBroadphaseInterface broadphases.
     * The btHashedOverlappingPairCache and btSortedOverlappingPairCache classes are two implementations.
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
    /** The btAxisSweep3 is an efficient implementation of the 3d axis sweep and prune broadphase.
     * It uses arrays rather then lists for storage of the 3 axis. Also it operates using 16 bit integer coordinates instead of floats.
     * For large worlds and many objects, use bt32BitAxisSweep3 or btDbvtBroadphase instead. bt32BitAxisSweep3 has higher precision and allows more then 16384 objects at the cost of more memory and bit of performance.
     * @remarks IDL: `interface btAxisSweep3`
     * @remarks C++: `class btAxisSweep3` (bullet/src/BulletCollision/BroadphaseCollision/btAxisSweep3.h:1031)
     */
    class btAxisSweep3 {
        constructor(worldAabbMin: btVector3, worldAabbMax: btVector3, maxHandles?: number, pairCache?: btOverlappingPairCache, disableRaycastAccelerator?: boolean);
    }
    /** The btBroadphaseInterface class provides an interface to detect aabb-overlapping object pairs.
     * Some implementations for this broadphase interface include btAxisSweep3, bt32BitAxisSweep3 and btDbvtBroadphase.
     * The actual overlapping pair management, storage, adding and removing of pairs is dealt by the btOverlappingPairCache class.
     * @remarks IDL: `interface btBroadphaseInterface`
     * @remarks C++: `class btBroadphaseInterface` (bullet/src/BulletCollision/BroadphaseCollision/btBroadphaseInterface.h:51)
     */
    class btBroadphaseInterface {
        /** @remarks IDL: `btOverlappingPairCache getOverlappingPairCache();`
         * @remarks C++: `btOverlappingPairCache * getOverlappingPairCache();` (bullet/src/BulletCollision/BroadphaseCollision/btBroadphaseInterface.h:68)
         */
        getOverlappingPairCache(): btOverlappingPairCache;
    }
    /** btCollisionConfiguration allows to configure Bullet collision detection
     * stack allocator size, default collision algorithms and persistent manifold pool size
     * @todo: describe the meaning
     * @remarks IDL: `interface btCollisionConfiguration`
     * @remarks C++: `class btCollisionConfiguration` (bullet/src/BulletCollision/CollisionDispatch/btCollisionConfiguration.h:26)
     */
    class btCollisionConfiguration {
    }
    /** The btDbvtBroadphase implements a broadphase using two dynamic AABB bounding volume hierarchies/trees (see btDbvt).
     * One tree is used for static/non-moving objects, and another tree is used for dynamic objects. Objects can move from one tree to the other.
     * This is a very fast broadphase, especially for very dynamic worlds where many objects are moving. Its insert/add and remove of objects is generally faster than the sweep and prune broadphases btAxisSweep3 and bt32BitAxisSweep3.
     * @remarks IDL: `interface btDbvtBroadphase`
     * @remarks C++: `class btDbvtBroadphase` (bullet/src/BulletCollision/BroadphaseCollision/btDbvtBroadphase.h:62)
     */
    class btDbvtBroadphase {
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
    /** The btRigidBodyConstructionInfo structure provides information to create a rigid body. Setting mass to zero creates a fixed (non-dynamic) rigid body.
     * For dynamic objects, you can use the collision shape to approximate the local inertia tensor, otherwise use the zero vector (default argument)
     * You can use the motion state to synchronize the world transform between physics and graphics objects.
     * And if the motion state is provided, the rigid body will initialize its initial world transform from the motion state,
     * m_startWorldTransform is only used when you don't provide a motion state.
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
        /** best simulation results when friction is non-zero
         * @remarks IDL: `attribute float m_friction;`
         * @remarks C++: `btScalar m_friction;` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:131)
         */
        m_friction: number;
        get_m_rollingFriction(): number;
        set_m_rollingFriction(m_rollingFriction: number): void;
        /** the m_rollingFriction prevents rounded shapes, such as spheres, cylinders and capsules from rolling forever.
         * See Bullet/Demos/RollingFrictionDemo for usage
         * @remarks IDL: `attribute float m_rollingFriction;`
         * @remarks C++: `btScalar m_rollingFriction;` (bullet/src/BulletDynamics/Dynamics/btRigidBody.h:134)
         */
        m_rollingFriction: number;
        get_m_restitution(): number;
        set_m_restitution(m_restitution: number): void;
        /** best simulation results using zero restitution.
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
        /** Additional damping can help avoiding lowpass jitter motion, help stability for ragdolls etc.
         * Such damping is undesirable, so once the overall simulation quality of the rigid body dynamics system has improved, this should become obsolete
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
    /** The btRigidBody is the main class for rigid body objects. It is derived from btCollisionObject, so it keeps a pointer to a btCollisionShape.
     * It is recommended for performance and memory use to share btCollisionShape objects whenever possible.
     * There are 3 types of rigid bodies:
     * - A) Dynamic rigid bodies, with positive mass. Motion is controlled by rigid body dynamics.
     * - B) Fixed objects with zero mass. They are not moving (basically collision objects)
     * - C) Kinematic objects, which are objects without mass, but the user can move them. There is on-way interaction, and Bullet calculates a velocity based on the timestep and previous and current world transform.
     * Bullet automatically deactivates dynamic rigid bodies, when the velocity is below a threshold for a given time.
     * Deactivated (sleeping) rigid bodies don't take any processing time, except a minor broadphase collision detection impact (to allow active objects to activate/wake up sleeping objects)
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
        /** XXX AMMO local addition to bullet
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
        /** XXX AMMO local addition to bullet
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
        /** btMotionState allows to automatic synchronize the world transform for active objects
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
        /** to keep collision detection and dynamics separate we don't store a rigidbody pointer
         * but a rigidbody is derived from btCollisionObject, so we can safely perform an upcast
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
        /** is this rigidbody added to a btCollisionWorld/btDynamicsWorld/btBroadphase?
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
    /** TypedConstraint is the baseclass for Bullet constraints and vehicles
     * @remarks IDL: `interface btTypedConstraint`
     * @remarks C++: `class btTypedConstraint` (bullet/src/BulletDynamics/ConstraintSolver/btTypedConstraint.h:77)
     */
    class btTypedConstraint {
        /** enableFeedback will allow to read the applied linear and angular impulse
         * use getAppliedImpulse, getAppliedLinearImpulse and getAppliedAngularImpulse to read feedback information
         * @remarks IDL: `void enableFeedback(boolean needsFeedback);`
         * @remarks C++: `void enableFeedback(bool);` (bullet/src/BulletDynamics/ConstraintSolver/btTypedConstraint.h:324)
         */
        enableFeedback(needsFeedback: boolean): void;
        /** @remarks IDL: `float getBreakingImpulseThreshold();`
         * @remarks C++: `btScalar getBreakingImpulseThreshold() const;` (bullet/src/BulletDynamics/ConstraintSolver/btTypedConstraint.h:223)
         */
        getBreakingImpulseThreshold(): number;
        /** @remarks IDL: `void setBreakingImpulseThreshold([Const] float threshold);`
         * @remarks C++: `void setBreakingImpulseThreshold(btScalar);` (bullet/src/BulletDynamics/ConstraintSolver/btTypedConstraint.h:228)
         */
        setBreakingImpulseThreshold(threshold: number): void;
        /** return the local value of parameter
         * @remarks IDL: `float getParam(long num, long axis);`
         * @remarks C++: `btScalar getParam(int, int) const;` (bullet/src/BulletDynamics/ConstraintSolver/btTypedConstraint.h:356)
         */
        getParam(num: number, axis: number): number;
        /** override the default global value of a parameter (such as ERP or CFM), optionally provide the axis (0..5).
         * If no axis is provided, it uses the default axis for this constraint.
         * @remarks IDL: `void setParam(long num, float value, long axis);`
         * @remarks C++: `void setParam(int, btScalar, int);` (bullet/src/BulletDynamics/ConstraintSolver/btTypedConstraint.h:353)
         */
        setParam(num: number, value: number, axis: number): void;
        /** @remarks IDL: `long getConstraintType();`
         * @remarks C++: `btTypedConstraintType getConstraintType() const;` (bullet/src/BulletDynamics/ConstraintSolver/btTypedConstraint.h:337)
         */
        getConstraintType(): number;
        /** getAppliedImpulse is an estimated total applied impulse.
         * This feedback could be used to determine breaking constraints or playing sounds.
         * @remarks IDL: `float getAppliedImpulse();`
         * @remarks C++: `btScalar getAppliedImpulse() const;` (bullet/src/BulletDynamics/ConstraintSolver/btTypedConstraint.h:331)
         */
        getAppliedImpulse(): number;
        /** @remarks IDL: `long getUserConstraintType();`
         * @remarks C++: `int getUserConstraintType() const;` (bullet/src/BulletDynamics/ConstraintSolver/btTypedConstraint.h:266)
         */
        getUserConstraintType(): number;
        /** @remarks IDL: `void setUserConstraintType(long userConstraintType);`
         * @remarks C++: `void setUserConstraintType(int);` (bullet/src/BulletDynamics/ConstraintSolver/btTypedConstraint.h:271)
         */
        setUserConstraintType(userConstraintType: number): void;
        /** @remarks IDL: `long getUserConstraintId();`
         * @remarks C++: `int getUserConstraintId() const;` (bullet/src/BulletDynamics/ConstraintSolver/btTypedConstraint.h:281)
         */
        getUserConstraintId(): number;
        /** @remarks IDL: `void setUserConstraintId(long uid);`
         * @remarks C++: `void setUserConstraintId(int);` (bullet/src/BulletDynamics/ConstraintSolver/btTypedConstraint.h:276)
         */
        setUserConstraintId(uid: number): void;
        /** @remarks IDL: `boolean isEnabled();`
         * @remarks C++: `bool isEnabled() const;` (bullet/src/BulletDynamics/ConstraintSolver/btTypedConstraint.h:233)
         */
        isEnabled(): boolean;
        /** @remarks IDL: `void setEnabled(boolean enabled);`
         * @remarks C++: `void setEnabled(bool);` (bullet/src/BulletDynamics/ConstraintSolver/btTypedConstraint.h:238)
         */
        setEnabled(enabled: boolean): void;
        /** 设置单向约束模式（仅对 btPoint2PointConstraint 与 btSphericalConeRodConstraint 生效，其它约束类型保持双向）
         * mode: 0 = 双向（默认），1 = A→B（仅驱动 B 端，A 端不接收冲量），2 = B→A（仅驱动 A 端，B 端不接收冲量）
         * @remarks IDL: `void setOneWayMode(long mode);`
         * @remarks C++: `void setOneWayMode(int);` (bullet/src/BulletDynamics/ConstraintSolver/btTypedConstraint.h:169)
         */
        setOneWayMode(mode: number): void;
        /** 获取单向约束模式（0 = 双向，1 = A→B，2 = B→A）
         * @remarks IDL: `long getOneWayMode();`
         * @remarks C++: `int getOneWayMode() const;` (bullet/src/BulletDynamics/ConstraintSolver/btTypedConstraint.h:181)
         */
        getOneWayMode(): number;
    }
    type btConstraintParams = "BT_CONSTRAINT_ERP" | "BT_CONSTRAINT_STOP_ERP" | "BT_CONSTRAINT_CFM" | "BT_CONSTRAINT_STOP_CFM";
    /** point to point constraint between two rigidbodies each with a pivotpoint that descibes the 'ballsocket' location in local space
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
    /** btGeneric6DofConstraint between two rigidbodies each with a pivotpoint that descibes the axis location in local space
     *
     * btGeneric6DofConstraint can leave any of the 6 degree of freedom 'free' or 'locked'.
     * currently this limit supports rotational motors<br>
     * <ul>
     * <li> For Linear limits, use btGeneric6DofConstraint.setLinearUpperLimit, btGeneric6DofConstraint.setLinearLowerLimit. You can set the parameters with the btTranslationalLimitMotor structure accsesible through the btGeneric6DofConstraint.getTranslationalLimitMotor method.
     * At this moment translational motors are not supported. May be in the future. </li>
     *
     * <li> For Angular limits, use the btRotationalLimitMotor structure for configuring the limit.
     * This is accessible through btGeneric6DofConstraint.getLimitMotor method,
     * This brings support for limit parameters and motors. </li>
     *
     * <li> Angulars limits have these possible ranges:
     * <table border=1 >
     * <tr>
     * 	<td><b>AXIS</b></td>
     * 	<td><b>MIN ANGLE</b></td>
     * 	<td><b>MAX ANGLE</b></td>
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
        /** set frame offset for body A and refresh cached transforms immediately
         * @remarks IDL: `void setFrameOffsetA([Const, Ref] btTransform frameOffset);`
         * @remarks C++: `void setFrameOffsetA(const btTransform &);` (bullet/src/BulletDynamics/ConstraintSolver/btGeneric6DofConstraint.h:414)
         */
        setFrameOffsetA(frameOffset: btTransform): void;
        /** set frame offset for body B and refresh cached transforms immediately
         * @remarks IDL: `void setFrameOffsetB([Const, Ref] btTransform frameOffset);`
         * @remarks C++: `void setFrameOffsetB(const btTransform &);` (bullet/src/BulletDynamics/ConstraintSolver/btGeneric6DofConstraint.h:421)
         */
        setFrameOffsetB(frameOffset: btTransform): void;
        /** @remarks IDL: `btTransform getFrameOffsetB();`
         * @remarks C++: `const btTransform & getFrameOffsetB() const;` (bullet/src/BulletDynamics/ConstraintSolver/btGeneric6DofConstraint.h:397)
         */
        getFrameOffsetB(): btTransform;
    }
    /** DOF index used in enableSpring() and setStiffness() means:
     * 0 : translation X
     * 1 : translation Y
     * 2 : translation Z
     * 3 : rotation X (3rd Euler rotational around new position of X axis, range [-PI+epsilon, PI-epsilon] )
     * 4 : rotation Y (2nd Euler rotational around new position of Y axis, range [-PI/2+epsilon, PI/2-epsilon] )
     * 5 : rotation Z (1st Euler rotational around Z axis, range [-PI+epsilon, PI-epsilon] )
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
        /** @remarks IDL: `float getStiffness(long index);`
         * @remarks C++: `btScalar getStiffness(int) const;` (bullet/src/BulletDynamics/ConstraintSolver/btGeneric6DofSpringConstraint.h:62)
         */
        getStiffness(index: number): number;
        /** @remarks IDL: `float getDamping(long index);`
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
    /** The btSequentialImpulseConstraintSolver is a fast SIMD implementation of the Projected Gauss Seidel (iterative LCP) method.
     * @remarks IDL: `interface btSequentialImpulseConstraintSolver`
     * @remarks C++: `class btSequentialImpulseConstraintSolver` (bullet/src/BulletDynamics/ConstraintSolver/btSequentialImpulseConstraintSolver.h:31)
     */
    class btSequentialImpulseConstraintSolver {
        constructor();
    }
    /** btConeTwistConstraint can be used to simulate ragdoll joints (upper arm, leg etc)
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
        /** setMotorTarget:
         * q: the desired rotation of bodyA wrt bodyB.
         * note: if q violates the joint limits, the internal target is clamped to avoid conflicting impulses (very bad for stability)
         * note: don't forget to enableMotor()
         * @remarks IDL: `void setMotorTarget([Const,Ref] btQuaternion q);`
         * @remarks C++: `void setMotorTarget(const btQuaternion &);` (bullet/src/BulletDynamics/ConstraintSolver/btConeTwistConstraint.h:273)
         */
        setMotorTarget(q: btQuaternion): void;
        /** same as above, but q is the desired rotation of frameA wrt frameB in constraint space
         * @remarks IDL: `void setMotorTargetInConstraintSpace([Const,Ref] btQuaternion q);`
         * @remarks C++: `void setMotorTargetInConstraintSpace(const btQuaternion &);` (bullet/src/BulletDynamics/ConstraintSolver/btConeTwistConstraint.h:276)
         */
        setMotorTargetInConstraintSpace(q: btQuaternion): void;
    }
    /** TypedConstraint is the baseclass for Bullet constraints and vehicles
     * @remarks IDL: `interface btSphericalConeRodConstraint`
     * @remarks C++: `class btSphericalConeRodConstraint` (bullet/src/BulletDynamics/ConstraintSolver/btSphericalConeRodConstraint.h:23)
     */
    class btSphericalConeRodConstraint extends btTypedConstraint {
        constructor(rbA: btRigidBody, rbB: btRigidBody, pivotInA: btVector3, pivotInB: btVector3, length: number);
        /** 设置/读取某侧圆锥限位。enabled=false 关闭；halfAngle >= pi（或非有限）时视为退化为球并关闭该侧限位；
         * axisLocal 会在归一化前校验长度，非法时使用默认值 (0,-1,0)（或保留旧轴）并关闭该侧限位。
         * @remarks IDL: `void setConeLimitA(boolean enabled, [Const, Ref] btVector3 axisLocal, float halfAngle);`
         * @remarks C++: `void setConeLimitA(bool, const btVector3 &, btScalar);` (bullet/src/BulletDynamics/ConstraintSolver/btSphericalConeRodConstraint.h:70)
         */
        setConeLimitA(enabled: boolean, axisLocal: btVector3, halfAngle: number): void;
        /** @remarks IDL: `void setConeLimitB(boolean enabled, [Const, Ref] btVector3 axisLocal, float halfAngle);`
         * @remarks C++: `void setConeLimitB(bool, const btVector3 &, btScalar);` (bullet/src/BulletDynamics/ConstraintSolver/btSphericalConeRodConstraint.h:71)
         */
        setConeLimitB(enabled: boolean, axisLocal: btVector3, halfAngle: number): void;
        /** @remarks IDL: `boolean getConeLimitAEnabled();`
         * @remarks C++: `bool getConeLimitAEnabled() const;` (bullet/src/BulletDynamics/ConstraintSolver/btSphericalConeRodConstraint.h:72)
         */
        getConeLimitAEnabled(): boolean;
        /** @remarks IDL: `boolean getConeLimitBEnabled();`
         * @remarks C++: `bool getConeLimitBEnabled() const;` (bullet/src/BulletDynamics/ConstraintSolver/btSphericalConeRodConstraint.h:73)
         */
        getConeLimitBEnabled(): boolean;
        /** @remarks IDL: `btVector3 getConeAxisA();`
         * @remarks C++: `const btVector3 & getConeAxisA() const;` (bullet/src/BulletDynamics/ConstraintSolver/btSphericalConeRodConstraint.h:74)
         */
        getConeAxisA(): btVector3;
        /** @remarks IDL: `btVector3 getConeAxisB();`
         * @remarks C++: `const btVector3 & getConeAxisB() const;` (bullet/src/BulletDynamics/ConstraintSolver/btSphericalConeRodConstraint.h:75)
         */
        getConeAxisB(): btVector3;
        /** @remarks IDL: `float getConeHalfAngleA();`
         * @remarks C++: `btScalar getConeHalfAngleA() const;` (bullet/src/BulletDynamics/ConstraintSolver/btSphericalConeRodConstraint.h:76)
         */
        getConeHalfAngleA(): number;
        /** @remarks IDL: `float getConeHalfAngleB();`
         * @remarks C++: `btScalar getConeHalfAngleB() const;` (bullet/src/BulletDynamics/ConstraintSolver/btSphericalConeRodConstraint.h:77)
         */
        getConeHalfAngleB(): number;
        /** @remarks IDL: `float getLength();`
         * @remarks C++: `btScalar getLength() const;` (bullet/src/BulletDynamics/ConstraintSolver/btSphericalConeRodConstraint.h:79)
         */
        getLength(): number;
        /** @remarks IDL: `void setLength(float length);`
         * @remarks C++: `void setLength(btScalar);` (bullet/src/BulletDynamics/ConstraintSolver/btSphericalConeRodConstraint.h:80)
         */
        setLength(length: number): void;
        /** @remarks IDL: `btVector3 getPivotInA();`
         * @remarks C++: `const btVector3 & getPivotInA() const;` (bullet/src/BulletDynamics/ConstraintSolver/btSphericalConeRodConstraint.h:81)
         */
        getPivotInA(): btVector3;
        /** @remarks IDL: `btVector3 getPivotInB();`
         * @remarks C++: `const btVector3 & getPivotInB() const;` (bullet/src/BulletDynamics/ConstraintSolver/btSphericalConeRodConstraint.h:82)
         */
        getPivotInB(): btVector3;
        /** @remarks IDL: `void setPivotInA([Const, Ref] btVector3 pivot);`
         * @remarks C++: `void setPivotInA(const btVector3 &);` (bullet/src/BulletDynamics/ConstraintSolver/btSphericalConeRodConstraint.h:83)
         */
        setPivotInA(pivot: btVector3): void;
        /** @remarks IDL: `void setPivotInB([Const, Ref] btVector3 pivot);`
         * @remarks C++: `void setPivotInB(const btVector3 &);` (bullet/src/BulletDynamics/ConstraintSolver/btSphericalConeRodConstraint.h:84)
         */
        setPivotInB(pivot: btVector3): void;
        /** @remarks IDL: `void setLengthErpFactor(float factor);`
         * @remarks C++: `void setLengthErpFactor(btScalar);` (bullet/src/BulletDynamics/ConstraintSolver/btSphericalConeRodConstraint.h:86)
         */
        setLengthErpFactor(factor: number): void;
        /** @remarks IDL: `float getLengthErpFactor();`
         * @remarks C++: `btScalar getLengthErpFactor() const;` (bullet/src/BulletDynamics/ConstraintSolver/btSphericalConeRodConstraint.h:87)
         */
        getLengthErpFactor(): number;
        /** @remarks IDL: `void setLengthCfm(float cfm);`
         * @remarks C++: `void setLengthCfm(btScalar);` (bullet/src/BulletDynamics/ConstraintSolver/btSphericalConeRodConstraint.h:88)
         */
        setLengthCfm(cfm: number): void;
        /** @remarks IDL: `float getLengthCfm();`
         * @remarks C++: `btScalar getLengthCfm() const;` (bullet/src/BulletDynamics/ConstraintSolver/btSphericalConeRodConstraint.h:89)
         */
        getLengthCfm(): number;
        /** @remarks IDL: `void setConeErpFactor(float factor);`
         * @remarks C++: `void setConeErpFactor(btScalar);` (bullet/src/BulletDynamics/ConstraintSolver/btSphericalConeRodConstraint.h:90)
         */
        setConeErpFactor(factor: number): void;
        /** @remarks IDL: `float getConeErpFactor();`
         * @remarks C++: `btScalar getConeErpFactor() const;` (bullet/src/BulletDynamics/ConstraintSolver/btSphericalConeRodConstraint.h:91)
         */
        getConeErpFactor(): number;
        /** @remarks IDL: `void setConeCfm(float cfm);`
         * @remarks C++: `void setConeCfm(btScalar);` (bullet/src/BulletDynamics/ConstraintSolver/btSphericalConeRodConstraint.h:92)
         */
        setConeCfm(cfm: number): void;
        /** @remarks IDL: `float getConeCfm();`
         * @remarks C++: `btScalar getConeCfm() const;` (bullet/src/BulletDynamics/ConstraintSolver/btSphericalConeRodConstraint.h:93)
         */
        getConeCfm(): number;
        /** 默认值：摆动阻尼 3.0 (1/s)、每侧归中刚度 2.0 (1/s^2)；传 <=0 关闭对应项。
         * @remarks IDL: `void setSwingDamping(float damping);`
         * @remarks C++: `void setSwingDamping(btScalar);` (bullet/src/BulletDynamics/ConstraintSolver/btSphericalConeRodConstraint.h:96)
         */
        setSwingDamping(damping: number): void;
        /** @remarks IDL: `float getSwingDamping();`
         * @remarks C++: `btScalar getSwingDamping() const;` (bullet/src/BulletDynamics/ConstraintSolver/btSphericalConeRodConstraint.h:97)
         */
        getSwingDamping(): number;
        /** @remarks IDL: `void setSwingCentering(float centering);`
         * @remarks C++: `void setSwingCentering(btScalar);` (bullet/src/BulletDynamics/ConstraintSolver/btSphericalConeRodConstraint.h:98)
         */
        setSwingCentering(centering: number): void;
        /** @remarks IDL: `float getSwingCentering();`
         * @remarks C++: `btScalar getSwingCentering() const;` (bullet/src/BulletDynamics/ConstraintSolver/btSphericalConeRodConstraint.h:99)
         */
        getSwingCentering(): number;
        /** @remarks IDL: `float getCurrentAngleA();`
         * @remarks C++: `btScalar getCurrentAngleA() const;` (bullet/src/BulletDynamics/ConstraintSolver/btSphericalConeRodConstraint.h:101)
         */
        getCurrentAngleA(): number;
        /** @remarks IDL: `float getCurrentAngleB();`
         * @remarks C++: `btScalar getCurrentAngleB() const;` (bullet/src/BulletDynamics/ConstraintSolver/btSphericalConeRodConstraint.h:102)
         */
        getCurrentAngleB(): number;
        /** @remarks IDL: `float getCurrentDistance();`
         * @remarks C++: `btScalar getCurrentDistance() const;` (bullet/src/BulletDynamics/ConstraintSolver/btSphericalConeRodConstraint.h:103)
         */
        getCurrentDistance(): number;
    }
    /** hinge constraint between two rigidbodies each with a pivotpoint that descibes the axis location in local space
     * axis defines the orientation of the hinge axis
     * @remarks IDL: `interface btHingeConstraint`
     * @remarks C++: `class btHingeConstraint` (bullet/src/BulletDynamics/ConstraintSolver/btHingeConstraint.h:50)
     */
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
        /** extra motor API, including ability to set a target rotation (as opposed to angular velocity)
         * note: setMotorTarget sets angular velocity under the hood, so you must call it every tick to
         *       maintain a given angular target.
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
    /** TypedConstraint is the baseclass for Bullet constraints and vehicles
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
    /** CollisionWorld is interface and container for the collision detection
     * @remarks IDL: `interface btCollisionWorld`
     * @remarks C++: `class btCollisionWorld` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:88)
     */
    class btCollisionWorld {
        /** @remarks IDL: `btDispatcher getDispatcher();`
         * @remarks C++: `btDispatcher * getDispatcher();` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:138)
         */
        getDispatcher(): btDispatcher;
        /** rayTest performs a raycast on all objects in the btCollisionWorld, and calls the resultCallback
         * This allows for several queries: first hit, all hits, any hit, dependent on the value returned by the callback.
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
        /** convexTest performs a swept convex cast on all objects in the btCollisionWorld, and calls the resultCallback
         * This allows for several queries: first hit, all hits, any hit, dependent on the value return by the callback.
         * @remarks IDL: `void convexSweepTest([Const] btConvexShape castShape, [Const, Ref] btTransform from, [Const, Ref] btTransform to, [Ref] ConvexResultCallback resultCallback, float allowedCcdPenetration);`
         * @remarks C++: `void convexSweepTest(const btConvexShape *, const btTransform &, const btTransform &, ConvexResultCallback &, btScalar) const;` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:449)
         */
        convexSweepTest(castShape: btConvexShape, from: btTransform, to: btTransform, resultCallback: ConvexResultCallback, allowedCcdPenetration: number): void;
        /** contactTest performs a discrete collision test between two collision objects and calls the resultCallback if overlap if detected.
         * it reports one or more contact points (including the one with deepest penetration)
         * @remarks IDL: `void contactPairTest(btCollisionObject colObjA, btCollisionObject colObjB, [Ref] ContactResultCallback resultCallback);`
         * @remarks C++: `void contactPairTest(btCollisionObject *, btCollisionObject *, ContactResultCallback &);` (bullet/src/BulletCollision/CollisionDispatch/btCollisionWorld.h:457)
         */
        contactPairTest(colObjA: btCollisionObject, colObjB: btCollisionObject, resultCallback: ContactResultCallback): void;
        /** contactTest performs a discrete collision test between colObj against all objects in the btCollisionWorld, and calls the resultCallback.
         * it reports one or more contact points for every overlapping object (including the one with deepest penetration)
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
        setDebugDrawer(debugDrawer: btIDebugDraw): void;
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
        /** the computeOverlappingPairs is usually already called by performDiscreteCollisionDetection (or stepSimulation)
         * it can be useful to use if you perform ray tests without collision detection/simulation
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
    /** The btDynamicsWorld is the interface class for several dynamics implementation, basic, discrete, parallel, and continuous etc.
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
    /** btDiscreteDynamicsWorld provides discrete rigid body simulation
     * those classes replace the obsolete CcdPhysicsEnvironment/CcdPhysicsController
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
        /** apply gravity, call this once per timestep
         * @remarks IDL: `void applyGravity();`
         * @remarks C++: `void applyGravity();` (bullet/src/BulletDynamics/Dynamics/btDiscreteDynamicsWorld.h:178)
         */
        applyGravity(): void;
        /** the forces on each rigidbody is accumulating together with gravity. clear this after each timestep.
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
        /** obsolete, use addAction instead
         * @remarks IDL: `void addVehicle(btRaycastVehicle vehicle);`
         * @remarks C++: `void addVehicle(btActionInterface *);` (bullet/src/BulletDynamics/Dynamics/btDiscreteDynamicsWorld.h:192)
         */
        addVehicle(vehicle: btRaycastVehicle): void;
        /** obsolete, use removeAction instead
         * @remarks IDL: `void removeVehicle(btRaycastVehicle vehicle);`
         * @remarks C++: `void removeVehicle(btActionInterface *);` (bullet/src/BulletDynamics/Dynamics/btDiscreteDynamicsWorld.h:194)
         */
        removeVehicle(vehicle: btRaycastVehicle): void;
        /** obsolete, use updateActions instead
         * @remarks IDL: `void updateVehicles(float timeStep);`
         * @remarks C++: `void updateVehicles(btScalar);` (bullet/src/BulletDynamics/Dynamics/btDiscreteDynamicsWorld.h:186)
         */
        updateVehicles(timeStep: number): void;
        /** if maxSubSteps > 0, it will interpolate motion between fixedTimeStep's
         * @remarks IDL: `long stepSimulation(float timeStep, optional long maxSubSteps, optional float fixedTimeStep);`
         * @remarks C++: `int stepSimulation(btScalar, int, btScalar);` (bullet/src/BulletDynamics/Dynamics/btDiscreteDynamicsWorld.h:107)
         */
        stepSimulation(timeStep: number, maxSubSteps?: number, fixedTimeStep?: number): number;
        /** XXX EMSCRIPTEN: Contact callback support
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
    /** btVehicleRaycaster is provides interface for between vehicle simulation and raycasting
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
        /** contactnormal
         * @remarks IDL: `attribute btVector3 m_contactNormalWS;`
         * @remarks C++: `btVector3 m_contactNormalWS;` (bullet/src/BulletDynamics/Vehicle/btWheelInfo.h:43)
         */
        m_contactNormalWS: btVector3;
        get_m_contactPointWS(): btVector3;
        set_m_contactPointWS(m_contactPointWS: btVector3): void;
        /** raycast hitpoint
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
        /** raycast starting point
         * @remarks IDL: `attribute btVector3 m_hardPointWS;`
         * @remarks C++: `btVector3 m_hardPointWS;` (bullet/src/BulletDynamics/Vehicle/btWheelInfo.h:46)
         */
        m_hardPointWS: btVector3;
        get_m_wheelDirectionWS(): btVector3;
        set_m_wheelDirectionWS(m_wheelDirectionWS: btVector3): void;
        /** direction in worldspace
         * @remarks IDL: `attribute btVector3 m_wheelDirectionWS;`
         * @remarks C++: `btVector3 m_wheelDirectionWS;` (bullet/src/BulletDynamics/Vehicle/btWheelInfo.h:47)
         */
        m_wheelDirectionWS: btVector3;
        get_m_wheelAxleWS(): btVector3;
        set_m_wheelAxleWS(m_wheelAxleWS: btVector3): void;
        /** axle in worldspace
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
        get_m_groundObject(): any;
        set_m_groundObject(m_groundObject: any): void;
        /** could be general void* ptr
         * @remarks IDL: `attribute any m_groundObject;`
         * @remarks C++: `void * m_groundObject;` (bullet/src/BulletDynamics/Vehicle/btWheelInfo.h:50)
         */
        m_groundObject: any;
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
    /** btWheelInfo contains information per wheel about friction and suspension.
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
        /** calculated by suspension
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
        /** const or modified by steering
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
    /** Basic interface to allow actions such as vehicles and characters to be updated inside a btDynamicsWorld
     * @remarks IDL: `interface btActionInterface`
     * @remarks C++: `class btActionInterface` (bullet/src/BulletDynamics/Dynamics/btActionInterface.h:26)
     */
    class btActionInterface {
        /** @remarks IDL: `void updateAction (btCollisionWorld collisionWorld, float deltaTimeStep);`
         * @remarks C++: `void updateAction(btCollisionWorld *, btScalar);` (bullet/src/BulletDynamics/Dynamics/btActionInterface.h:39)
         */
        updateAction(collisionWorld: btCollisionWorld, deltaTimeStep: number): void;
    }
    /** btKinematicCharacterController is an object that supports a sliding motion in a world.
     * It uses a ghost object and convex sweep test to test for upcoming collisions. This is combined with discrete collision detection to recover from penetrations.
     * Interaction between btKinematicCharacterController and dynamic rigid bodies needs to be explicity implemented by the user.
     * @remarks IDL: `interface btKinematicCharacterController`
     * @remarks C++: `class btKinematicCharacterController` (bullet/src/BulletDynamics/Character/btKinematicCharacterController.h:37)
     */
    class btKinematicCharacterController extends btActionInterface {
        constructor(ghostObject: btPairCachingGhostObject, convexShape: btConvexShape, stepHeight: number, upAxis?: number);
        /** @remarks IDL: `void setUpAxis (long axis);`
         * @remarks C++: `void setUpAxis(int);` (bullet/src/BulletDynamics/Character/btKinematicCharacterController.h:115)
         */
        setUpAxis(axis: number): void;
        /** This should probably be called setPositionIncrementPerSimulatorStep.
         * This is neither a direction nor a velocity, but the amount to
         * increment the position each simulation iteration, regardless
         * of dt.
         * This call will reset any velocity set by setVelocityForTimeInterval().
         * @remarks IDL: `void setWalkDirection ([Const,Ref] btVector3 walkDirection);`
         * @remarks C++: `void setWalkDirection(const btVector3 &);` (bullet/src/BulletDynamics/Character/btKinematicCharacterController.h:129)
         */
        setWalkDirection(walkDirection: btVector3): void;
        /** Caller provides a velocity with which the character should move for
         * the given time period.  After the time period, velocity is reset
         * to zero.
         * This call will reset any walk direction set by setWalkDirection().
         * Negative time intervals will result in no motion.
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
        /** The max slope determines the maximum angle that the controller can walk up.
         * The slope angle is measured in radians.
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
    /** rayCast vehicle, very special constraint that turn a rigidbody into a vehicle.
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
        /** Velocity of vehicle (positive if velocity vector has same direction as foward vector)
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
        /** Worldspace forward vector
         * @remarks IDL: `btVector3 getForwardVector();`
         * @remarks C++: `btVector3 getForwardVector() const;` (bullet/src/BulletDynamics/Vehicle/btRaycastVehicle.h:172)
         */
        getForwardVector(): btVector3;
        /** backwards compatibility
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
    /** The btGhostObject can keep track of all objects that are overlapping
     * By default, this overlap is based on the AABB
     * This is useful for creating a character controller, collision sensors/triggers, explosions etc.
     * We plan on adding rayTest and other queries for the btGhostObject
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
    /** The btGhostPairCallback interfaces and forwards adding and removal of overlapping pairs from the btBroadphaseInterface to btGhostObject.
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
    /** Face
     * @remarks IDL: `interface Face`
     * @remarks C++: `class Face` (bullet/src/BulletSoftBody/btSoftBody.h:245)
     */
    class Face {
        get_m_n(): ReadonlyArray<Node>;
        set_m_n(m_n: ReadonlyArray<Node>): void;
        /** Node pointers
         * @remarks IDL: `attribute Node[] m_n;`
         * @remarks C++: `Node *[3] m_n;` (bullet/src/BulletSoftBody/btSoftBody.h:247)
         */
        m_n: ReadonlyArray<Node>;
        get_m_normal(): btVector3;
        set_m_normal(m_normal: btVector3): void;
        /** Normal
         * @remarks IDL: `attribute btVector3 m_normal;`
         * @remarks C++: `btVector3 m_normal;` (bullet/src/BulletSoftBody/btSoftBody.h:248)
         */
        m_normal: btVector3;
        get_m_ra(): number;
        set_m_ra(m_ra: number): void;
        /** Rest area
         * @remarks IDL: `attribute float m_ra;`
         * @remarks C++: `btScalar m_ra;` (bullet/src/BulletSoftBody/btSoftBody.h:249)
         */
        m_ra: number;
    }
    class tFaceArray {
        size(): number;
        at(n: number): Face;
    }
    /** Node
     * @remarks IDL: `interface Node`
     * @remarks C++: `class Node` (bullet/src/BulletSoftBody/btSoftBody.h:221)
     */
    class Node {
        get_m_x(): btVector3;
        set_m_x(m_x: btVector3): void;
        /** Position
         * @remarks IDL: `attribute btVector3 m_x;`
         * @remarks C++: `btVector3 m_x;` (bullet/src/BulletSoftBody/btSoftBody.h:223)
         */
        m_x: btVector3;
        get_m_q(): btVector3;
        set_m_q(m_q: btVector3): void;
        /** Previous step position
         * @remarks IDL: `attribute btVector3 m_q;`
         * @remarks C++: `btVector3 m_q;` (bullet/src/BulletSoftBody/btSoftBody.h:224)
         */
        m_q: btVector3;
        get_m_v(): btVector3;
        set_m_v(m_v: btVector3): void;
        /** Velocity
         * @remarks IDL: `attribute btVector3 m_v;`
         * @remarks C++: `btVector3 m_v;` (bullet/src/BulletSoftBody/btSoftBody.h:225)
         */
        m_v: btVector3;
        get_m_f(): btVector3;
        set_m_f(m_f: btVector3): void;
        /** Force accumulator
         * @remarks IDL: `attribute btVector3 m_f;`
         * @remarks C++: `btVector3 m_f;` (bullet/src/BulletSoftBody/btSoftBody.h:226)
         */
        m_f: btVector3;
        get_m_n(): btVector3;
        set_m_n(m_n: btVector3): void;
        /** Normal
         * @remarks IDL: `attribute btVector3 m_n;`
         * @remarks C++: `btVector3 m_n;` (bullet/src/BulletSoftBody/btSoftBody.h:227)
         */
        m_n: btVector3;
        get_m_im(): number;
        set_m_im(m_im: number): void;
        /** 1/mass
         * @remarks IDL: `attribute float m_im;`
         * @remarks C++: `btScalar m_im;` (bullet/src/BulletSoftBody/btSoftBody.h:228)
         */
        m_im: number;
        get_m_area(): number;
        set_m_area(m_area: number): void;
        /** Area
         * @remarks IDL: `attribute float m_area;`
         * @remarks C++: `btScalar m_area;` (bullet/src/BulletSoftBody/btSoftBody.h:229)
         */
        m_area: number;
    }
    class tNodeArray {
        size(): number;
        at(n: number): Node;
    }
    /** Material
     * @remarks IDL: `interface Material`
     * @remarks C++: `class Material` (bullet/src/BulletSoftBody/btSoftBody.h:207)
     */
    class Material {
        get_m_kLST(): number;
        set_m_kLST(m_kLST: number): void;
        /** Linear stiffness coefficient [0,1]
         * @remarks IDL: `attribute float m_kLST;`
         * @remarks C++: `btScalar m_kLST;` (bullet/src/BulletSoftBody/btSoftBody.h:209)
         */
        m_kLST: number;
        get_m_kAST(): number;
        set_m_kAST(m_kAST: number): void;
        /** Area/Angular stiffness coefficient [0,1]
         * @remarks IDL: `attribute float m_kAST;`
         * @remarks C++: `btScalar m_kAST;` (bullet/src/BulletSoftBody/btSoftBody.h:210)
         */
        m_kAST: number;
        get_m_kVST(): number;
        set_m_kVST(m_kVST: number): void;
        /** Volume stiffness coefficient [0,1]
         * @remarks IDL: `attribute float m_kVST;`
         * @remarks C++: `btScalar m_kVST;` (bullet/src/BulletSoftBody/btSoftBody.h:211)
         */
        m_kVST: number;
        get_m_flags(): number;
        set_m_flags(m_flags: number): void;
        /** Flags
         * @remarks IDL: `attribute long m_flags;`
         * @remarks C++: `int m_flags;` (bullet/src/BulletSoftBody/btSoftBody.h:212)
         */
        m_flags: number;
    }
    class tMaterialArray {
        size(): number;
        at(n: number): Material;
    }
    /** Anchor
     * @remarks IDL: `interface Anchor`
     * @remarks C++: `class Anchor` (bullet/src/BulletSoftBody/btSoftBody.h:285)
     */
    class Anchor {
        get_m_node(): Node;
        set_m_node(m_node: Node): void;
        /** Node pointer
         * @remarks IDL: `attribute Node m_node;`
         * @remarks C++: `Node * m_node;` (bullet/src/BulletSoftBody/btSoftBody.h:287)
         */
        m_node: Node;
        get_m_local(): btVector3;
        set_m_local(m_local: btVector3): void;
        /** Anchor position in body space
         * @remarks IDL: `attribute btVector3 m_local;`
         * @remarks C++: `btVector3 m_local;` (bullet/src/BulletSoftBody/btSoftBody.h:288)
         */
        m_local: btVector3;
        get_m_body(): btRigidBody;
        set_m_body(m_body: btRigidBody): void;
        /** Body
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
        /** Impulse matrix
         * @remarks IDL: `attribute btMatrix3x3 m_c0;`
         * @remarks C++: `btMatrix3x3 m_c0;` (bullet/src/BulletSoftBody/btSoftBody.h:291)
         */
        m_c0: btMatrix3x3;
        get_m_c1(): btVector3;
        set_m_c1(m_c1: btVector3): void;
        /** Relative anchor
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
    /** Config
     * @remarks IDL: `interface Config`
     * @remarks C++: `class Config` (bullet/src/BulletSoftBody/btSoftBody.h:562)
     */
    class Config {
        get_kVCF(): number;
        set_kVCF(kVCF: number): void;
        /** Velocities correction factor (Baumgarte)
         * @remarks IDL: `attribute float kVCF;`
         * @remarks C++: `btScalar kVCF;` (bullet/src/BulletSoftBody/btSoftBody.h:565)
         */
        kVCF: number;
        get_kDP(): number;
        set_kDP(kDP: number): void;
        /** Damping coefficient [0,1]
         * @remarks IDL: `attribute float kDP;`
         * @remarks C++: `btScalar kDP;` (bullet/src/BulletSoftBody/btSoftBody.h:566)
         */
        kDP: number;
        get_kDG(): number;
        set_kDG(kDG: number): void;
        /** Drag coefficient [0,+inf]
         * @remarks IDL: `attribute float kDG;`
         * @remarks C++: `btScalar kDG;` (bullet/src/BulletSoftBody/btSoftBody.h:567)
         */
        kDG: number;
        get_kLF(): number;
        set_kLF(kLF: number): void;
        /** Lift coefficient [0,+inf]
         * @remarks IDL: `attribute float kLF;`
         * @remarks C++: `btScalar kLF;` (bullet/src/BulletSoftBody/btSoftBody.h:568)
         */
        kLF: number;
        get_kPR(): number;
        set_kPR(kPR: number): void;
        /** Pressure coefficient [-inf,+inf]
         * @remarks IDL: `attribute float kPR;`
         * @remarks C++: `btScalar kPR;` (bullet/src/BulletSoftBody/btSoftBody.h:569)
         */
        kPR: number;
        get_kVC(): number;
        set_kVC(kVC: number): void;
        /** Volume conversation coefficient [0,+inf]
         * @remarks IDL: `attribute float kVC;`
         * @remarks C++: `btScalar kVC;` (bullet/src/BulletSoftBody/btSoftBody.h:570)
         */
        kVC: number;
        get_kDF(): number;
        set_kDF(kDF: number): void;
        /** Dynamic friction coefficient [0,1]
         * @remarks IDL: `attribute float kDF;`
         * @remarks C++: `btScalar kDF;` (bullet/src/BulletSoftBody/btSoftBody.h:571)
         */
        kDF: number;
        get_kMT(): number;
        set_kMT(kMT: number): void;
        /** Pose matching coefficient [0,1]
         * @remarks IDL: `attribute float kMT;`
         * @remarks C++: `btScalar kMT;` (bullet/src/BulletSoftBody/btSoftBody.h:572)
         */
        kMT: number;
        get_kCHR(): number;
        set_kCHR(kCHR: number): void;
        /** Rigid contacts hardness [0,1]
         * @remarks IDL: `attribute float kCHR;`
         * @remarks C++: `btScalar kCHR;` (bullet/src/BulletSoftBody/btSoftBody.h:573)
         */
        kCHR: number;
        get_kKHR(): number;
        set_kKHR(kKHR: number): void;
        /** Kinetic contacts hardness [0,1]
         * @remarks IDL: `attribute float kKHR;`
         * @remarks C++: `btScalar kKHR;` (bullet/src/BulletSoftBody/btSoftBody.h:574)
         */
        kKHR: number;
        get_kSHR(): number;
        set_kSHR(kSHR: number): void;
        /** Soft contacts hardness [0,1]
         * @remarks IDL: `attribute float kSHR;`
         * @remarks C++: `btScalar kSHR;` (bullet/src/BulletSoftBody/btSoftBody.h:575)
         */
        kSHR: number;
        get_kAHR(): number;
        set_kAHR(kAHR: number): void;
        /** Anchors hardness [0,1]
         * @remarks IDL: `attribute float kAHR;`
         * @remarks C++: `btScalar kAHR;` (bullet/src/BulletSoftBody/btSoftBody.h:576)
         */
        kAHR: number;
        get_kSRHR_CL(): number;
        set_kSRHR_CL(kSRHR_CL: number): void;
        /** Soft vs rigid hardness [0,1] (cluster only)
         * @remarks IDL: `attribute float kSRHR_CL;`
         * @remarks C++: `btScalar kSRHR_CL;` (bullet/src/BulletSoftBody/btSoftBody.h:577)
         */
        kSRHR_CL: number;
        get_kSKHR_CL(): number;
        set_kSKHR_CL(kSKHR_CL: number): void;
        /** Soft vs kinetic hardness [0,1] (cluster only)
         * @remarks IDL: `attribute float kSKHR_CL;`
         * @remarks C++: `btScalar kSKHR_CL;` (bullet/src/BulletSoftBody/btSoftBody.h:578)
         */
        kSKHR_CL: number;
        get_kSSHR_CL(): number;
        set_kSSHR_CL(kSSHR_CL: number): void;
        /** Soft vs soft hardness [0,1] (cluster only)
         * @remarks IDL: `attribute float kSSHR_CL;`
         * @remarks C++: `btScalar kSSHR_CL;` (bullet/src/BulletSoftBody/btSoftBody.h:579)
         */
        kSSHR_CL: number;
        get_kSR_SPLT_CL(): number;
        set_kSR_SPLT_CL(kSR_SPLT_CL: number): void;
        /** Soft vs rigid impulse split [0,1] (cluster only)
         * @remarks IDL: `attribute float kSR_SPLT_CL;`
         * @remarks C++: `btScalar kSR_SPLT_CL;` (bullet/src/BulletSoftBody/btSoftBody.h:580)
         */
        kSR_SPLT_CL: number;
        get_kSK_SPLT_CL(): number;
        set_kSK_SPLT_CL(kSK_SPLT_CL: number): void;
        /** Soft vs rigid impulse split [0,1] (cluster only)
         * @remarks IDL: `attribute float kSK_SPLT_CL;`
         * @remarks C++: `btScalar kSK_SPLT_CL;` (bullet/src/BulletSoftBody/btSoftBody.h:581)
         */
        kSK_SPLT_CL: number;
        get_kSS_SPLT_CL(): number;
        set_kSS_SPLT_CL(kSS_SPLT_CL: number): void;
        /** Soft vs rigid impulse split [0,1] (cluster only)
         * @remarks IDL: `attribute float kSS_SPLT_CL;`
         * @remarks C++: `btScalar kSS_SPLT_CL;` (bullet/src/BulletSoftBody/btSoftBody.h:582)
         */
        kSS_SPLT_CL: number;
        get_maxvolume(): number;
        set_maxvolume(maxvolume: number): void;
        /** Maximum volume ratio for pose
         * @remarks IDL: `attribute float maxvolume;`
         * @remarks C++: `btScalar maxvolume;` (bullet/src/BulletSoftBody/btSoftBody.h:583)
         */
        maxvolume: number;
        get_timescale(): number;
        set_timescale(timescale: number): void;
        /** Time scale
         * @remarks IDL: `attribute float timescale;`
         * @remarks C++: `btScalar timescale;` (bullet/src/BulletSoftBody/btSoftBody.h:584)
         */
        timescale: number;
        get_viterations(): number;
        set_viterations(viterations: number): void;
        /** Velocities solver iterations
         * @remarks IDL: `attribute long viterations;`
         * @remarks C++: `int viterations;` (bullet/src/BulletSoftBody/btSoftBody.h:585)
         */
        viterations: number;
        get_piterations(): number;
        set_piterations(piterations: number): void;
        /** Positions solver iterations
         * @remarks IDL: `attribute long piterations;`
         * @remarks C++: `int piterations;` (bullet/src/BulletSoftBody/btSoftBody.h:586)
         */
        piterations: number;
        get_diterations(): number;
        set_diterations(diterations: number): void;
        /** Drift solver iterations
         * @remarks IDL: `attribute long diterations;`
         * @remarks C++: `int diterations;` (bullet/src/BulletSoftBody/btSoftBody.h:587)
         */
        diterations: number;
        get_citerations(): number;
        set_citerations(citerations: number): void;
        /** Cluster solver iterations
         * @remarks IDL: `attribute long citerations;`
         * @remarks C++: `int citerations;` (bullet/src/BulletSoftBody/btSoftBody.h:588)
         */
        citerations: number;
        get_collisions(): number;
        set_collisions(collisions: number): void;
        /** Collisions flags
         * @remarks IDL: `attribute long collisions;`
         * @remarks C++: `int collisions;` (bullet/src/BulletSoftBody/btSoftBody.h:589)
         */
        collisions: number;
    }
    /** The btSoftBody is an class to simulate cloth and volumetric soft bodies.
     * There is two-way interaction between btSoftBody and btRigidBody/btCollisionObject.
     * @remarks IDL: `interface btSoftBody`
     * @remarks C++: `class btSoftBody` (bullet/src/BulletSoftBody/btSoftBody.h:71)
     */
    class btSoftBody extends btCollisionObject {
        constructor(worldInfo: btSoftBodyWorldInfo, node_count: number, x: btVector3, m: ReadonlyArray<number>);
        get_m_cfg(): Config;
        set_m_cfg(m_cfg: Config): void;
        /** Configuration
         * @remarks IDL: `attribute Config m_cfg;`
         * @remarks C++: `Config m_cfg;` (bullet/src/BulletSoftBody/btSoftBody.h:648)
         */
        m_cfg: Config;
        get_m_nodes(): tNodeArray;
        set_m_nodes(m_nodes: tNodeArray): void;
        /** Nodes
         * @remarks IDL: `attribute tNodeArray m_nodes;`
         * @remarks C++: `tNodeArray m_nodes;` (bullet/src/BulletSoftBody/btSoftBody.h:654)
         */
        m_nodes: tNodeArray;
        get_m_faces(): tFaceArray;
        set_m_faces(m_faces: tFaceArray): void;
        /** Faces
         * @remarks IDL: `attribute tFaceArray m_faces;`
         * @remarks C++: `tFaceArray m_faces;` (bullet/src/BulletSoftBody/btSoftBody.h:656)
         */
        m_faces: tFaceArray;
        get_m_materials(): tMaterialArray;
        set_m_materials(m_materials: tMaterialArray): void;
        /** Materials
         * @remarks IDL: `attribute tMaterialArray m_materials;`
         * @remarks C++: `tMaterialArray m_materials;` (bullet/src/BulletSoftBody/btSoftBody.h:662)
         */
        m_materials: tMaterialArray;
        get_m_anchors(): tAnchorArray;
        set_m_anchors(m_anchors: tAnchorArray): void;
        /** Anchors
         * @remarks IDL: `attribute tAnchorArray m_anchors;`
         * @remarks C++: `tAnchorArray m_anchors;` (bullet/src/BulletSoftBody/btSoftBody.h:658)
         */
        m_anchors: tAnchorArray;
        /** @remarks IDL: `boolean checkLink( long node0, long node1);`
         * @remarks C++: `bool checkLink(int, int) const;` (bullet/src/BulletSoftBody/btSoftBody.h:708)
         */
        checkLink(node0: number, node1: number): boolean;
        /** Check for existring face
         * @remarks IDL: `boolean checkFace( long node0, long node1, long node2);`
         * @remarks C++: `bool checkFace(int, int, int) const;` (bullet/src/BulletSoftBody/btSoftBody.h:713)
         */
        checkFace(node0: number, node1: number, node2: number): boolean;
        /** Append material
         * @remarks IDL: `Material appendMaterial();`
         * @remarks C++: `Material * appendMaterial();` (bullet/src/BulletSoftBody/btSoftBody.h:717)
         */
        appendMaterial(): Material;
        /** Append node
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
        /** Append anchor
         * @remarks IDL: `void appendAnchor( long node, btRigidBody body, boolean disableCollisionBetweenLinkedBodies, float influence);`
         * @remarks C++: `void appendAnchor(int, btRigidBody *, bool, btScalar);` (bullet/src/BulletSoftBody/btSoftBody.h:763)
         */
        appendAnchor(node: number, body: btRigidBody, disableCollisionBetweenLinkedBodies: boolean, influence: number): void;
        /** Add force (or gravity) to a node of the body
         * @remarks IDL: `void addForce([Const, Ref] btVector3 force, long node);`
         * @remarks C++: `void addForce(const btVector3 &, int);` (bullet/src/BulletSoftBody/btSoftBody.h:777)
         */
        addForce(force: btVector3): void;
        /** Add force (or gravity) to a node of the body
         * @remarks IDL: `void addForce([Const, Ref] btVector3 force, long node);`
         * @remarks C++: `void addForce(const btVector3 &, int);` (bullet/src/BulletSoftBody/btSoftBody.h:777)
         */
        addForce(force: btVector3, node: number): void;
        /** Add aero force to a node of the body
         * @remarks IDL: `void addAeroForceToNode([Const, Ref] btVector3 windVelocity, long nodeIndex);`
         * @remarks C++: `void addAeroForceToNode(const btVector3 &, int);` (bullet/src/BulletSoftBody/btSoftBody.h:780)
         */
        addAeroForceToNode(windVelocity: btVector3, nodeIndex: number): void;
        /** Get total mass
         * @remarks IDL: `float getTotalMass();`
         * @remarks C++: `btScalar getTotalMass() const;` (bullet/src/BulletSoftBody/btSoftBody.h:800)
         */
        getTotalMass(): number;
        /** Set total mass (weighted by previous masses)
         * @remarks IDL: `void setTotalMass( float mass, boolean fromfaces);`
         * @remarks C++: `void setTotalMass(btScalar, bool);` (bullet/src/BulletSoftBody/btSoftBody.h:802)
         */
        setTotalMass(mass: number, fromfaces: boolean): void;
        /** Set mass
         * @remarks IDL: `void setMass(long node, float mass);`
         * @remarks C++: `void setMass(int, btScalar);` (bullet/src/BulletSoftBody/btSoftBody.h:795)
         */
        setMass(node: number, mass: number): void;
        /** Transform
         * @remarks IDL: `void transform( [Const, Ref] btTransform trs);`
         * @remarks C++: `void transform(const btTransform &);` (bullet/src/BulletSoftBody/btSoftBody.h:811)
         */
        transform(trs: btTransform): void;
        /** Translate
         * @remarks IDL: `void translate( [Const, Ref] btVector3 trs);`
         * @remarks C++: `void translate(const btVector3 &);` (bullet/src/BulletSoftBody/btSoftBody.h:813)
         */
        translate(trs: btVector3): void;
        /** Rotate
         * @remarks IDL: `void rotate( [Const, Ref] btQuaternion rot);`
         * @remarks C++: `void rotate(const btQuaternion &);` (bullet/src/BulletSoftBody/btSoftBody.h:815)
         */
        rotate(rot: btQuaternion): void;
        /** Scale
         * @remarks IDL: `void scale(  [Const, Ref] btVector3 scl);`
         * @remarks C++: `void scale(const btVector3 &);` (bullet/src/BulletSoftBody/btSoftBody.h:817)
         */
        scale(scl: btVector3): void;
        /** Generate clusters (K-mean)
         * generateClusters with k=0 will create a convex cluster for each tetrahedron or triangle
         * otherwise an approximation will be used (better performance)
         * @remarks IDL: `long generateClusters(long k, optional long maxiterations);`
         * @remarks C++: `int generateClusters(int, int);` (bullet/src/BulletSoftBody/btSoftBody.h:855)
         */
        generateClusters(k: number, maxiterations?: number): number;
        /** Generate bending constraints based on distance in the adjency graph
         * @remarks IDL: `long generateBendingConstraints(long distance, Material mat);`
         * @remarks C++: `int generateBendingConstraints(int, Material *);` (bullet/src/BulletSoftBody/btSoftBody.h:845)
         */
        generateBendingConstraints(distance: number, mat: Material): number;
        /** Cast
         * @remarks IDL: `btSoftBody upcast(btCollisionObject colObj);`
         * @remarks C++: `const btSoftBody * upcast(const btCollisionObject *);` (bullet/src/BulletSoftBody/btSoftBody.h:931)
         */
        upcast(colObj: btCollisionObject): btSoftBody;
        /** Get link resting lengths scale
         * @remarks IDL: `float getRestLengthScale();`
         * @remarks C++: `btScalar getRestLengthScale();` (bullet/src/BulletSoftBody/btSoftBody.h:819)
         */
        getRestLengthScale(): number;
        /** Scale resting length of all springs
         * @remarks IDL: `void setRestLengthScale(float restLength);`
         * @remarks C++: `void setRestLengthScale(btScalar);` (bullet/src/BulletSoftBody/btSoftBody.h:821)
         */
        setRestLengthScale(restLength: number): void;
    }
    /** btSoftBodyRigidBodyCollisionConfiguration add softbody interaction on top of btDefaultCollisionConfiguration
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
    /** btDiscreteDynamicsWorld provides discrete rigid body simulation
     * those classes replace the obsolete CcdPhysicsEnvironment/CcdPhysicsController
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
        /** removeCollisionObject will first check if it is a rigid body, if so call removeRigidBody otherwise call btDiscreteDynamicsWorld::removeCollisionObject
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
        /** Create a rope
         * @remarks IDL: `btSoftBody CreateRope([Ref] btSoftBodyWorldInfo worldInfo, [Const, Ref] btVector3 from, [Const, Ref] btVector3 to, long res, long fixeds);`
         * @remarks C++: `btSoftBody * CreateRope(btSoftBodyWorldInfo &, const btVector3 &, const btVector3 &, int, int);` (bullet/src/BulletSoftBody/btSoftBodyHelpers.h:76)
         */
        CreateRope(worldInfo: btSoftBodyWorldInfo, from: btVector3, to: btVector3, res: number, fixeds: number): btSoftBody;
        /** Create a patch
         * @remarks IDL: `btSoftBody CreatePatch([Ref] btSoftBodyWorldInfo worldInfo, [Const, Ref] btVector3 corner00, [Const, Ref] btVector3 corner10, [Const, Ref] btVector3 corner01, [Const, Ref] btVector3 corner11, long resx, long resy, long fixeds, boolean gendiags);`
         * @remarks C++: `btSoftBody * CreatePatch(btSoftBodyWorldInfo &, const btVector3 &, const btVector3 &, const btVector3 &, const btVector3 &, int, int, int, bool);` (bullet/src/BulletSoftBody/btSoftBodyHelpers.h:82)
         */
        CreatePatch(worldInfo: btSoftBodyWorldInfo, corner00: btVector3, corner10: btVector3, corner01: btVector3, corner11: btVector3, resx: number, resy: number, fixeds: number, gendiags: boolean): btSoftBody;
        /** Create a patch with UV Texture Coordinates
         * @remarks IDL: `btSoftBody CreatePatchUV([Ref] btSoftBodyWorldInfo worldInfo, [Const, Ref] btVector3 corner00, [Const, Ref] btVector3 corner10, [Const, Ref] btVector3 corner01, [Const, Ref] btVector3 corner11, long resx, long resy, long fixeds, boolean gendiags, float[] tex_coords);`
         * @remarks C++: `btSoftBody * CreatePatchUV(btSoftBodyWorldInfo &, const btVector3 &, const btVector3 &, const btVector3 &, const btVector3 &, int, int, int, bool, float *);` (bullet/src/BulletSoftBody/btSoftBodyHelpers.h:92)
         */
        CreatePatchUV(worldInfo: btSoftBodyWorldInfo, corner00: btVector3, corner10: btVector3, corner01: btVector3, corner11: btVector3, resx: number, resy: number, fixeds: number, gendiags: boolean, tex_coords: ReadonlyArray<number>): btSoftBody;
        /** Create an ellipsoid
         * @remarks IDL: `btSoftBody CreateEllipsoid([Ref] btSoftBodyWorldInfo worldInfo, [Const, Ref] btVector3 center, [Const, Ref] btVector3 radius, long res);`
         * @remarks C++: `btSoftBody * CreateEllipsoid(btSoftBodyWorldInfo &, const btVector3 &, const btVector3 &, int);` (bullet/src/BulletSoftBody/btSoftBodyHelpers.h:104)
         */
        CreateEllipsoid(worldInfo: btSoftBodyWorldInfo, center: btVector3, radius: btVector3, res: number): btSoftBody;
        /** Create from trimesh
         * @remarks IDL: `btSoftBody CreateFromTriMesh([Ref] btSoftBodyWorldInfo worldInfo, float[] vertices, long[] triangles, long ntriangles, boolean randomizeConstraints);`
         * @remarks C++: `btSoftBody * CreateFromTriMesh(btSoftBodyWorldInfo &, const btScalar *, const int *, int, bool);` (bullet/src/BulletSoftBody/btSoftBodyHelpers.h:109)
         */
        CreateFromTriMesh(worldInfo: btSoftBodyWorldInfo, vertices: ReadonlyArray<number>, triangles: ReadonlyArray<number>, ntriangles: number, randomizeConstraints: boolean): btSoftBody;
        /** Create from convex-hull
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
    function addFunction(func: (...args: any[]) => any, signature: string): number;

    /** 释放 `addFunction` 返回的函数指针（移除 wasm 函数表里的槽位）。 */
    function removeFunction(ptr: number): void;

    /** 把 wasm 内存中的指针还原成对应绑定类的对象。 */
    function wrapPointer<T>(ptr: number, clazz: new (...args: any[]) => T): T;

    /** `setInternalTickCallback` 回调的 wasm 签名，值为 "vif"：`void(int worldPtr, float timeStep)`。 */
    const INTERNAL_TICK_CALLBACK_SIGNATURE: string;
}
