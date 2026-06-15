import {useEffect, useState} from "react"
import {sceneConfig} from "./config"
import {baseHero, I_Hero} from "@/data/hero"
import {createSceneGrid} from "../utils/sceneHelper"
import {HealthBar} from "./components"
import {cn} from "@/utils/cn"
export default function DemoScenePage() {
  const [sceneData, setSceneData] = useState<{
    left: (I_Hero | undefined)[][]
    right: (I_Hero | undefined)[][]
  }>({
    left: [],
    right: [],
  })
  const [cardList, setCardList] = useState<I_Hero[]>(baseHero)
  const [price, setPrice] = useState(2) //价格每回合累加,那决定了卡牌不能超模
  const cellSize = sceneConfig.size

  /**
   * 初始化场景数据，创建左右两边的场景网格
   */
  const initSceneData = () => {
    const initData = createSceneGrid(sceneConfig.width, sceneConfig.height)
    setSceneData({
      left: initData,
      right: initData,
    })
  }

  useEffect(() => {
    initSceneData()
  }, [])
  return (
    <div className="demo-scene-page pt-24  flex  justify-center ">
      <div className=" w-5xl flex-col">
        <div className="flex flex-nowrap  pb-5">
          <HealthContent align="left" />

          <HealthContent align="right" />
        </div>
        <div className="sceneContent flex items-center  justify-between">
          <div className="leftBox">
            {sceneData.left.map((row, rowIndex) => {
              return (
                <div key={rowIndex} className="flex">
                  {row.map((cell, colIndex) => {
                    return (
                      <CellBox hero={cell} key={colIndex} cellSize={cellSize} />
                    )
                  })}
                </div>
              )
            })}
          </div>
          <div className="h-full w-10"></div>
          <div className="rightBox">
            {sceneData.right.map((row, rowIndex) => {
              return (
                <div key={rowIndex} className="flex">
                  {row.map((cell, colIndex) => {
                    return (
                      <CellBox hero={cell} key={colIndex} cellSize={cellSize} />
                    )
                  })}
                </div>
              )
            })}
          </div>
        </div>
        <CardListContent cardList={cardList} price={price} />
      </div>
    </div>
  )
}
const HealthContent = ({align}: {align: "left" | "right"}) => {
  return (
    <div
      className={cn(
        "w-1/2 flex",
        align === "left" ? "justify-start" : "justify-end",
      )}
    >
      {" "}
      <div className="w-96">
        {" "}
        <HealthBar current={100} max={100} />
      </div>
    </div>
  )
}
const CellBox = ({
  hero,
  cellSize,
}: {
  hero: I_Hero | undefined
  cellSize: number
}) => {
  return (
    <div
      className="border border-green-600"
      style={{
        width: cellSize,
        height: cellSize,
        margin: "-1px 0 0 -1px",
      }}
    ></div>
  )
}
const CardListContent = ({
  cardList,
  price,
}: {
  cardList: I_Hero[]
  price: number
}) => {
  return (
    <div className="flex items-center pt-5">
      <div className=" rounded-full bg-gray-300 size-12 min-w-12 flex items-center justify-center mr-4">
        <span className="text-lg font-bold">{price}</span>
      </div>
      <div className="flex items-center space-x-2.5 px-3 w-full">
        {cardList.map((card, index) => (
          <div
            key={index}
            className="border rounded border-blue-500 --w-12 w-18 h-24 --h-16 relative  flex-col"
          >
            <div className="rounded-full bg-amber-400 size-5 absolute -top-2 -left-2 text-[12px] flex-center text-sx">
              {card.price}
            </div>
            <div
              className="flex w-full text-center justify-center text-[14px] bg-blue-400"
              py-2
            >
              {card.name}
            </div>
          </div>
        ))}
      </div>

      <div className="min-w-4 text-nowrap">确认</div>
    </div>
  )
}
