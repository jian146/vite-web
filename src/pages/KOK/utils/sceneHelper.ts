import { I_Hero } from "@/data/hero"

/**
 * 快速创建二维数组
 * @param width 宽度（列数）
 * @param height 高度（行数）
 * @param defaultValue 默认值，默认为 undefined
 * @returns 二维数组
 */
export const create2DArray = <T>(
  width: number,
  height: number,
  defaultValue?: T
): (T | undefined)[][] => {
  const result: (T | undefined)[][] = []
  for (let i = 0; i < height; i++) {
    const row: (T | undefined)[] = []
    for (let j = 0; j < width; j++) {
      row.push(defaultValue)
    }
    result.push(row)
  }
  return result
}

/**
 * 根据 sceneConfig 快速创建场景网格（二维数组）
 * @param width 宽度
 * @param height 高度
 * @param defaultHero 默认英雄值，默认为 undefined
 * @returns 场景网格二维数组
 */
export const createSceneGrid = (
  width: number,
  height: number,
  defaultHero?: I_Hero
): (I_Hero | undefined)[][] => {
  return create2DArray<I_Hero>(width, height, defaultHero)
}
