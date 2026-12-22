/**
 * ammo-dna-native.d.ts
 *
 * 手写声明，对应用户构建的 ammo.wasm.js 上通过 `EXPORTED_FUNCTIONS` 暴露的
 * `_ammo_dna_*` / `_ammo_bvh_*` C API（实现见 `p:\ammo.js-kripken\ammo_dna_api.cpp`）。
 *
 * 约定：
 *  - 所有 handle / pointer 都是 wasm 线性内存里的整数地址（i32）；
 *  - `HEAPU8` 是 Emscripten 运行时暴露的堆视图，读写前必须确认内存没有增长
 *    （本套 API 在调用期间不分配大块内存，但 `HEAPU8` 引用仍应在每次调用后重新读取）；
 *  - `_ammo_dna_alloc` 返回 16 字节对齐的指针，必须用 `_ammo_dna_free` 释放；
 *  - Writer/Reader 的 handle 由 `*_create` 创建，必须 `*_destroy`；
 *  - BVH buffer 由调用方分配并持有，`_ammo_bvh_to_shape` 之后 shape 会引用它，
 *    因此 buffer 必须比 shape 活得更久。
 *
 * 该文件与 `AmmoDna.ts` 中的 `AmmoDnaModule` 是同一套签名；改 C API 时两处都要改。
 */

export interface AmmoDnaNative {
  /** Emscripten 堆视图（Uint8Array）。 */
  readonly HEAPU8: Uint8Array;

  // ---- Writer ----------------------------------------------------------
  _ammo_dna_writer_create(): number;
  _ammo_dna_writer_start(handle: number): void;
  _ammo_dna_writer_write_shape(handle: number, shape: number): void;
  _ammo_dna_writer_write_body(handle: number, body: number): void;
  _ammo_dna_writer_write_compound(handle: number, shape: number): void;
  _ammo_dna_writer_write_scene(handle: number, world: number, flags: number): void;
  _ammo_dna_writer_finish(handle: number): void;
  _ammo_dna_writer_buffer(handle: number): number;
  _ammo_dna_writer_size(handle: number): number;
  _ammo_dna_writer_destroy(handle: number): void;

  // ---- Reader ----------------------------------------------------------
  _ammo_dna_reader_create(): number;
  /** 读回时把 body / constraint 直接加入 world。 */
  _ammo_dna_reader_create_with_world(world: number): number;
  /** 返回 0 表示解析失败（文件损坏、版本不符、类型不支持）。 */
  _ammo_dna_reader_load(handle: number, data: number, len: number): number;
  _ammo_dna_reader_num_shapes(handle: number): number;
  _ammo_dna_reader_shape(handle: number, index: number): number;
  _ammo_dna_reader_num_bodies(handle: number): number;
  _ammo_dna_reader_body(handle: number, index: number): number;
  _ammo_dna_reader_num_constraints(handle: number): number;
  _ammo_dna_reader_constraint(handle: number, index: number): number;
  _ammo_dna_reader_destroy(handle: number): void;

  // ---- BVH（原地序列化） ------------------------------------------------
  /** 返回 0 表示该 shape 没有 optimized BVH。 */
  _ammo_bvh_size(shape: number): number;
  /** out 必须 16 字节对齐，size 必须 >= _ammo_bvh_size。 */
  _ammo_bvh_serialize(shape: number, out: number, size: number): number;
  /** 返回 buffer 内 BVH 指针；data 必须保持可写且 16 字节对齐。 */
  _ammo_bvh_deserialize(data: number, size: number): number;
  _ammo_bvh_from_shape(shape: number): number;
  /** shape 必须是 buildBvh=false 构造的 btBvhTriangleMeshShape。 */
  _ammo_bvh_to_shape(shape: number, bvh: number): number;

  // ---- util ------------------------------------------------------------
  _ammo_dna_alloc(size: number): number;
  _ammo_dna_free(ptr: number): void;
  /** 返回 ammo_dna_api.cpp 的 ABI 版本（当前 1）。 */
  _ammo_dna_version(): number;
}

/** 全局 Ammo 模块（加载后 `_ammo_dna_*` 与 `_ammo_bvh_*` 直接挂在 Ammo 上）。 */
export type AmmoDnaModule = AmmoDnaNative;
