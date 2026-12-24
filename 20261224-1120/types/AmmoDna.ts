/**
 * AmmoDna — Bullet DNA / BVH 序列化的 wasm 侧薄封装。
 *
 * 只依赖 Ammo 模块上的 C API（_ammo_dna_* / _ammo_bvh_*），
 * 不依赖具体 IDL 类型；shape/body 用 { ptr } 结构传入。
 *
 * 生命周期约定：
 *  - Writer.finish() 返回的 Uint8Array 已经拷出 wasm heap，可以长期保存；
 *  - Reader 在内部拷贝输入字节，load() 之后调用方可释放原 Uint8Array；
 *  - BvhBuffer 持有 wasm 内的 16 字节对齐 buffer，必须 dispose()，
 *    且要保证使用它的 shape 不再被访问后才能释放。
 */

export interface AmmoPtr {
  readonly ptr: number;
}

export interface AmmoDnaModule {
  HEAPU8: Uint8Array;

  _ammo_dna_writer_create(): number;
  _ammo_dna_writer_start(handle: number): void;
  _ammo_dna_writer_write_shape(handle: number, shape: number): void;
  _ammo_dna_writer_write_body(handle: number, body: number): void;
  _ammo_dna_writer_write_compound(handle: number, shape: number): void;
  _ammo_dna_writer_write_scene(handle: number, world: number, flags: number): void;
  _ammo_dna_writer_finish(handle: number): number;
  _ammo_dna_writer_buffer(handle: number): number;
  _ammo_dna_writer_size(handle: number): number;
  _ammo_dna_writer_destroy(handle: number): void;

  _ammo_dna_reader_create(): number;
  _ammo_dna_reader_create_with_world(world: number): number;
  _ammo_dna_reader_load(handle: number, data: number, len: number): number;
  _ammo_dna_reader_num_shapes(handle: number): number;
  _ammo_dna_reader_shape(handle: number, index: number): number;
  _ammo_dna_reader_num_bodies(handle: number): number;
  _ammo_dna_reader_body(handle: number, index: number): number;
  _ammo_dna_reader_num_constraints(handle: number): number;
  _ammo_dna_reader_constraint(handle: number, index: number): number;
  _ammo_dna_reader_destroy(handle: number): void;

  _ammo_bvh_size(shape: number): number;
  _ammo_bvh_serialize(shape: number, out: number, size: number): number;
  _ammo_bvh_deserialize(data: number, size: number): number;
  _ammo_bvh_from_shape(shape: number): number;
  _ammo_bvh_to_shape(shape: number, bvh: number): number;

  _ammo_dna_alloc(size: number): number;
  _ammo_dna_free(ptr: number): void;
  _ammo_dna_version(): number;
}

function assertHandle(handle: number, what: string): void {
  if (!handle) {
    throw new Error(`AmmoDna: ${what} failed (0 handle)`);
  }
}

/** DNA 写入器。先 start()，再 write*，最后 finish() 取字节。 */
export class AmmoDnaWriter {
  private handle: number;

  constructor(private readonly ammo: AmmoDnaModule) {
    this.handle = ammo._ammo_dna_writer_create();
    assertHandle(this.handle, 'writer_create');
  }

  start(): this {
    this.ammo._ammo_dna_writer_start(this.handle);
    return this;
  }

  writeShape(shape: AmmoPtr): this {
    this.ammo._ammo_dna_writer_write_shape(this.handle, shape.ptr);
    return this;
  }

  /** 必须先写 shape；C++ 侧会自动先写 body 的 collisionShape。 */
  writeBody(body: AmmoPtr): this {
    this.ammo._ammo_dna_writer_write_body(this.handle, body.ptr);
    return this;
  }

  /** compound 的 child 会被递归写入。 */
  writeCompound(shape: AmmoPtr): this {
    this.ammo._ammo_dna_writer_write_compound(this.handle, shape.ptr);
    return this;
  }

  /** flags bit0 = 同时写 constraints（要求 body 先写进同一 scene）。 */
  writeScene(world: AmmoPtr, flags = 0): this {
    this.ammo._ammo_dna_writer_write_scene(this.handle, world.ptr, flags);
    return this;
  }

  finish(): Uint8Array {
    this.ammo._ammo_dna_writer_finish(this.handle);
    const ptr = this.ammo._ammo_dna_writer_buffer(this.handle);
    const size = this.ammo._ammo_dna_writer_size(this.handle);
    if (!ptr || size <= 0) {
      throw new Error('AmmoDna: writer produced an empty buffer');
    }
    return this.ammo.HEAPU8.slice(ptr, ptr + size);
  }

  dispose(): void {
    if (this.handle) {
      this.ammo._ammo_dna_writer_destroy(this.handle);
      this.handle = 0;
    }
  }
}

/** DNA 读取器。load() 之后按索引取 shape/body 指针。 */
export class AmmoDnaReader {
  private handle: number;

  /**
   * @param world 可选；传入时读回的 body / constraint 会自动加入该 world，
   *              否则只创建对象，需调用方手动 addRigidBody / addConstraint。
   */
  constructor(private readonly ammo: AmmoDnaModule, world?: AmmoPtr) {
    this.handle = world
      ? ammo._ammo_dna_reader_create_with_world(world.ptr)
      : ammo._ammo_dna_reader_create();
    assertHandle(this.handle, 'reader_create');
  }

  load(bytes: Uint8Array): this {
    const ptr = this.ammo._ammo_dna_alloc(bytes.length);
    assertHandle(ptr, 'dna_alloc');
    try {
      this.ammo.HEAPU8.set(bytes, ptr);
      if (!this.ammo._ammo_dna_reader_load(this.handle, ptr, bytes.length)) {
        throw new Error('AmmoDna: reader_load failed (corrupt or unsupported DNA)');
      }
    } finally {
      this.ammo._ammo_dna_free(ptr);
    }
    return this;
  }

  get numShapes(): number {
    return this.ammo._ammo_dna_reader_num_shapes(this.handle);
  }

  get numBodies(): number {
    return this.ammo._ammo_dna_reader_num_bodies(this.handle);
  }

  get numConstraints(): number {
    return this.ammo._ammo_dna_reader_num_constraints(this.handle);
  }

  /** 返回 wasm 指针；调用方用 Ammo.wrapPointer(ptr, 具体类型) 包装。 */
  shape(index: number): number {
    return this.ammo._ammo_dna_reader_shape(this.handle, index);
  }

  body(index: number): number {
    return this.ammo._ammo_dna_reader_body(this.handle, index);
  }

  constraint(index: number): number {
    return this.ammo._ammo_dna_reader_constraint(this.handle, index);
  }

  dispose(): void {
    if (this.handle) {
      this.ammo._ammo_dna_reader_destroy(this.handle);
      this.handle = 0;
    }
  }
}

/** BVH 原地序列化工具（buffer 需 16 字节对齐）。 */
export class AmmoBvh {
  constructor(private readonly ammo: AmmoDnaModule) {}

  size(shape: AmmoPtr): number {
    return this.ammo._ammo_bvh_size(shape.ptr);
  }

  /** 序列化为字节；内部临时 buffer 用完即释放。 */
  serialize(shape: AmmoPtr): Uint8Array {
    const size = this.size(shape);
    if (size <= 0) {
      throw new Error('AmmoDna: shape has no optimized BVH');
    }
    const ptr = this.ammo._ammo_dna_alloc(size);
    assertHandle(ptr, 'dna_alloc');
    try {
      if (!this.ammo._ammo_bvh_serialize(shape.ptr, ptr, size)) {
        throw new Error('AmmoDna: bvh serializeInPlace failed');
      }
      return this.ammo.HEAPU8.slice(ptr, ptr + size);
    } finally {
      this.ammo._ammo_dna_free(ptr);
    }
  }

  /** 字节 -> 可挂到 shape 的 buffer；用完必须 dispose()。 */
  deserialize(bytes: Uint8Array): AmmoBvhBuffer {
    return new AmmoBvhBuffer(this.ammo, bytes);
  }

  fromShape(shape: AmmoPtr): number {
    return this.ammo._ammo_bvh_from_shape(shape.ptr);
  }
}

/** 持有 wasm 内 BVH buffer；调用 dispose() 释放。 */
export class AmmoBvhBuffer {
  private ptr: number;

  constructor(private readonly ammo: AmmoDnaModule, bytes: Uint8Array) {
    this.ptr = ammo._ammo_dna_alloc(bytes.length);
    assertHandle(this.ptr, 'dna_alloc');
    ammo.HEAPU8.set(bytes, this.ptr);
  }

  get pointer(): number {
    return this.ptr;
  }

  /** shape 必须是 buildBvh=false 构造的 btBvhTriangleMeshShape。 */
  attach(shape: AmmoPtr): void {
    if (!this.ammo._ammo_bvh_to_shape(shape.ptr, this.ptr)) {
      throw new Error('AmmoDna: bvh_to_shape failed');
    }
  }

  dispose(): void {
    if (this.ptr) {
      this.ammo._ammo_dna_free(this.ptr);
      this.ptr = 0;
    }
  }
}

export function exportShape(ammo: AmmoDnaModule, shape: AmmoPtr): Uint8Array {
  const w = new AmmoDnaWriter(ammo);
  try {
    return w.start().writeShape(shape).finish();
  } finally {
    w.dispose();
  }
}

export function exportBody(ammo: AmmoDnaModule, body: AmmoPtr): Uint8Array {
  const w = new AmmoDnaWriter(ammo);
  try {
    return w.start().writeBody(body).finish();
  } finally {
    w.dispose();
  }
}

export function exportCompound(ammo: AmmoDnaModule, shape: AmmoPtr): Uint8Array {
  const w = new AmmoDnaWriter(ammo);
  try {
    return w.start().writeCompound(shape).finish();
  } finally {
    w.dispose();
  }
}

export function exportScene(ammo: AmmoDnaModule, world: AmmoPtr, flags = 0): Uint8Array {
  const w = new AmmoDnaWriter(ammo);
  try {
    return w.start().writeScene(world, flags).finish();
  } finally {
    w.dispose();
  }
}
