import {useEffect, useState} from "react"
import {sceneConfig} from "./config"
import {I_Hero} from "@/data/hero"
import {createSceneGrid} from "../utils/sceneHelper"
import {HealthBar} from "./components"
export default function DemoScenePage() {
  const [sceneData, setSceneData] = useState<{
    left: (I_Hero | undefined)[][]
    right: (I_Hero | undefined)[][]
  }>({
    left: [],
    right: [],
  })
  const cellSize = sceneConfig.size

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
    <div className="demo-scene-page pt-24">
      <div className="">
        <div className="w-1/2">
          {" "}
          <HealthBar current={100} max={100} />
        </div>

        <div className="w-1/2">
          {" "}
          <HealthBar current={100} max={100} />
        </div>
      </div>
      <div className="sceneContent flex items-center justify-center">
        <div className="leftBox">
          {sceneData.left.map((row, rowIndex) => {
            return (
              <div key={rowIndex} className="flex">
                {row.map((cell, colIndex) => {
                  return (
                    <SceneBox hero={cell} key={colIndex} cellSize={cellSize} />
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
                    <SceneBox hero={cell} key={colIndex} cellSize={cellSize} />
                  )
                })}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

const SceneBox = ({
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
