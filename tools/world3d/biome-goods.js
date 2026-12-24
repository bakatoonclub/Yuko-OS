/* Regional gathering, fishing and chest rewards. Item IDs are part of the save format. */
export const BIOME_GOODS = {
  sakura: ['กลีบซากุระ', 'ไม้ซากุระ', 'อำพันชมพู', 'ปลาคาร์ปกลีบบัว', 'ปลาคาร์ปมุกชมพู', '#f4abc9'],
  autumn: ['ใบเมเปิลแดง', 'ไม้เมเปิล', 'อำพันใบไม้', 'ปลาครีบทองแดง', 'ปลาหางอำพัน', '#eda354'],
  oak: ['ลูกโอ๊ค', 'ไม้โอ๊ค', 'อำพันโอ๊ค', 'ปลาซิวป่าโอ๊ค', 'ปลาครีบมรกต', '#9db968'],
  snow: ['ดอกหิมะ', 'ไม้สนหิมะ', 'แกนน้ำแข็ง', 'ปลาเทราต์หิมะ', 'ปลาเทราต์แสงเหนือ', '#ace2ec'],
  oasis: ['ผลอินทผลัม', 'ไม้ปาล์ม', 'อำพันทะเลทราย', 'ปลาทรายเงิน', 'ปลาโอเอซิสทอง', '#f2cd73'],
  bamboo: ['หน่อไผ่', 'ลำไผ่', 'หยกหมอก', 'ปลาครีบหมอก', 'ปลาไผ่หยก', '#a7cca0'],
  crystal: ['เศษคริสตัล', 'ไม้ผลึก', 'แกนคริสตัล', 'ปลาเกล็ดผลึก', 'ปลาแสงปริซึม', '#c2a0f2']
};
export const CHEST_RARE = 15;
export const fishChance = luck => Math.min(24, 12 + 3 * (Number(luck) || 0));
export const biomeItem = (id, type) => 'bg_' + id + '_' + type;
export const biomeFish = (id, luck, sample = Math.random()) => biomeItem(id, sample * 100 < fishChance(luck) ? 'rare_fish' : 'fish');
export function biomeOrigin(item) {
  return Object.keys(BIOME_GOODS).find(id =>
    ['plant', 'wood', 'rare', 'fish', 'rare_fish'].some(type => biomeItem(id, type) === item));
}
export function resourcePoints(region) {
  return [[-12, -2, 'wood'], [12, -3, 'wood'], [-8, -9, 'plant'], [10, -11, 'plant'], [1, -13, 'plant']]
    .map(([dx, dz, type], i) => ({ id: region.id + ':' + i, x: region.x + dx, z: region.z + dz, type, item: biomeItem(region.id, type) }));
}
