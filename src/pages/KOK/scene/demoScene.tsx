import {useEffect, useState} from "react"
import {sceneConfig} from "./config"
import {baseHero, I_Hero} from "@/data/hero"
import {createSceneGrid} from "../utils/sceneHelper"
import {HealthBar} from "./components"
import {cn} from "@/utils/cn"
import {Button} from "antd"
export default function DemoScenePage() {
  const [sceneData, setSceneData] = useState<{
    left: (I_Hero | undefined)[][]
    right: (I_Hero | undefined)[][]
  }>({
    left: [],
    right: [],
  })
  const [cardList, setCardList] = useState<I_Hero[]>(baseHero)
  console.log("------sceneData", sceneData)
  const [price, setPrice] = useState(2) //价格每回合累加,那决定了卡牌不能超模
  const [isDragging, setIsDragging] = useState(false)
  const [dragCard, setDragCard] = useState<I_Hero | null>(null)
  const [dragSource, setDragSource] = useState<
    | {
        type: "hand"
        card: I_Hero
        index: number
      }
    | {
        type: "board"
        side: "left" | "right"
        row: number
        col: number
        card: I_Hero
      }
    | null
  >(null)
  const [dragPosition, setDragPosition] = useState({x: 0, y: 0})
  const [hoverCell, setHoverCell] = useState<{
    side: "left" | "right"
    row: number
    col: number
  } | null>(null)
  const [lockedCells, setLockedCells] = useState<{
    left: boolean[][]
    right: boolean[][]
  }>({left: [], right: []})

  const cellSize = sceneConfig.size

  const handleCardPointerDown = (e: any, card: I_Hero, index: number) => {
    e.preventDefault()
    setDragCard(card)
    setDragSource({type: "hand", card, index})
    setIsDragging(true)
    setDragPosition({x: e.clientX, y: e.clientY})
  }

  const handleBoardCellPointerDown = (
    e: any,
    card: I_Hero,
    side: "left" | "right",
    row: number,
    col: number,
  ) => {
    e.preventDefault()
    if (lockedCells[side][row]?.[col]) return
    setDragCard(card)
    setDragSource({type: "board", side, row, col, card})
    setIsDragging(true)
    setDragPosition({x: e.clientX, y: e.clientY})
  }

  /**
   * 放置拖拽的卡牌到目标格子
   * @param card
   * @param target
   * @returns
   */
  const placeDragCardToCell = (
    card: I_Hero,
    target: {side: "left" | "right"; row: number; col: number} | null,
    sourceType: "hand" | "board",
    sourceIndex?: number,
    sourceBoard?: {side: "left" | "right"; row: number; col: number},
  ) => {
    if (!card || !target) return false

    const sameSourceCell =
      sourceType === "board" &&
      sourceBoard &&
      sourceBoard.side === target.side &&
      sourceBoard.row === target.row &&
      sourceBoard.col === target.col

    const targetCellOccupied = sceneData[target.side][target.row][target.col]
    if (targetCellOccupied && !sameSourceCell) {
      return false
    }

    return true
  }

  useEffect(() => {
    if (!isDragging) return

    const onPointerMove = (e: PointerEvent) => {
      setDragPosition({x: e.clientX, y: e.clientY})

      const target = document.elementFromPoint(
        e.clientX,
        e.clientY,
      ) as HTMLElement | null
      if (target) {
        const cell = target.closest(".scene-cell") as HTMLElement | null
        if (cell) {
          const side = cell.dataset.side as "left" | "right" | undefined
          const row = cell.dataset.row ? Number(cell.dataset.row) : undefined
          const col = cell.dataset.col ? Number(cell.dataset.col) : undefined
          if (side && row !== undefined && col !== undefined) {
            setHoverCell({side, row, col})
            return
          }
        }
      }
      setHoverCell(null)
    }

    const onPointerUp = (e: PointerEvent) => {
      if (!dragCard || !dragSource) {
        setIsDragging(false)
        setDragCard(null)
        setDragSource(null)
        setHoverCell(null)
        return
      }

      const target = document.elementFromPoint(
        e.clientX,
        e.clientY,
      ) as HTMLElement | null
      const overHand = target?.closest("[data-drop-target='hand']")

      if (hoverCell) {
        const canPlace = placeDragCardToCell(
          dragCard,
          hoverCell,
          dragSource.type,
          dragSource.type === "hand" ? dragSource.index : undefined,
          dragSource.type === "board"
            ? {
                side: dragSource.side,
                row: dragSource.row,
                col: dragSource.col,
              }
            : undefined,
        )

        if (canPlace) {
          if (dragSource.type === "hand") {
            setSceneData((prev) => {
              const updated = {
                left: prev.left.map((row) => row.slice()),
                right: prev.right.map((row) => row.slice()),
              }
              const list =
                hoverCell.side === "left" ? updated.left : updated.right
              list[hoverCell.row][hoverCell.col] = dragCard
              return updated
            })
            setCardList((prev) => {
              if (
                dragSource.index !== undefined &&
                dragSource.index >= 0 &&
                dragSource.index < prev.length
              ) {
                return prev.filter((_, idx) => idx !== dragSource.index)
              }
              const index = prev.findIndex((item) => item === dragCard)
              if (index < 0) return prev
              return prev.filter((_, idx) => idx !== index)
            })
          } else {
            setSceneData((prev) => {
              const updated = {
                left: prev.left.map((row) => row.slice()),
                right: prev.right.map((row) => row.slice()),
              }
              if (
                dragSource.side !== hoverCell.side ||
                dragSource.row !== hoverCell.row ||
                dragSource.col !== hoverCell.col
              ) {
                updated[dragSource.side][dragSource.row][dragSource.col] =
                  undefined
              }
              const list =
                hoverCell.side === "left" ? updated.left : updated.right
              list[hoverCell.row][hoverCell.col] = dragCard
              return updated
            })
          }
        } else if (dragSource.type === "board") {
          setSceneData((prev) => {
            const updated = {
              left: prev.left.map((row) => row.slice()),
              right: prev.right.map((row) => row.slice()),
            }
            updated[dragSource.side][dragSource.row][dragSource.col] = dragCard
            return updated
          })
        }
      } else if (dragSource.type === "board" && overHand) {
        setSceneData((prev) => {
          const updated = {
            left: prev.left.map((row) => row.slice()),
            right: prev.right.map((row) => row.slice()),
          }
          updated[dragSource.side][dragSource.row][dragSource.col] = undefined
          return updated
        })
        setCardList((prev) => [...prev, dragCard])
      } else if (dragSource.type === "board") {
        setSceneData((prev) => {
          const updated = {
            left: prev.left.map((row) => row.slice()),
            right: prev.right.map((row) => row.slice()),
          }
          updated[dragSource.side][dragSource.row][dragSource.col] = dragCard
          return updated
        })
      } else if (dragSource.type === "hand") {
        setCardList((prev) => {
          const restored = prev.slice()
          restored.splice(dragSource.index, 0, dragCard)
          return restored
        })
      }

      setIsDragging(false)
      setDragCard(null)
      setDragSource(null)
      setHoverCell(null)
    }

    window.addEventListener("pointermove", onPointerMove)
    window.addEventListener("pointerup", onPointerUp)

    return () => {
      window.removeEventListener("pointermove", onPointerMove)
      window.removeEventListener("pointerup", onPointerUp)
    }
  }, [isDragging, dragCard, dragSource, hoverCell])

  /**
   * 初始化场景数据，创建左右两边的场景网格
   */
  const initSceneData = () => {
    const initData = createSceneGrid(sceneConfig.width, sceneConfig.height)
    setSceneData({
      left: initData,
      right: initData,
    })
    setLockedCells({
      left: initData.map((row) => row.map(() => false)),
      right: initData.map((row) => row.map(() => false)),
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
          <div className={cn("leftBox", isDragging && "bg-slate-200")}>
            {sceneData.left.map((row, rowIndex) => {
              return (
                <div key={rowIndex} className="flex">
                  {row.map((cell, colIndex) => {
                    const active =
                      hoverCell?.side === "left" &&
                      hoverCell.row === rowIndex &&
                      hoverCell.col === colIndex
                    const isLocked = lockedCells.left[rowIndex]?.[colIndex]
                    const hideSourceCell =
                      isDragging &&
                      dragSource?.type === "board" &&
                      dragSource.side === "left" &&
                      dragSource.row === rowIndex &&
                      dragSource.col === colIndex
                    return (
                      <CellBox
                        hero={cell}
                        key={colIndex}
                        cellSize={cellSize}
                        isDragging={isDragging}
                        isActive={active}
                        side="left"
                        row={rowIndex}
                        col={colIndex}
                        locked={!!isLocked}
                        hideHero={hideSourceCell}
                        onPointerDown={
                          cell && !isLocked
                            ? (e) =>
                                handleBoardCellPointerDown(
                                  e,
                                  cell,
                                  "left",
                                  rowIndex,
                                  colIndex,
                                )
                            : undefined
                        }
                      />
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
                    const active =
                      hoverCell?.side === "right" &&
                      hoverCell.row === rowIndex &&
                      hoverCell.col === colIndex
                    const isLocked = lockedCells.right[rowIndex]?.[colIndex]
                    const hideSourceCell =
                      isDragging &&
                      dragSource?.type === "board" &&
                      dragSource.side === "right" &&
                      dragSource.row === rowIndex &&
                      dragSource.col === colIndex
                    return (
                      <CellBox
                        hero={cell}
                        key={colIndex}
                        cellSize={cellSize}
                        isDragging={isDragging}
                        isActive={active}
                        side="right"
                        row={rowIndex}
                        col={colIndex}
                        locked={!!isLocked}
                        hideHero={hideSourceCell}
                        onPointerDown={
                          cell && !isLocked
                            ? (e) =>
                                handleBoardCellPointerDown(
                                  e,
                                  cell,
                                  "right",
                                  rowIndex,
                                  colIndex,
                                )
                            : undefined
                        }
                      />
                    )
                  })}
                </div>
              )
            })}
          </div>
        </div>
        <CardListContent
          cardList={cardList}
          price={price}
          onCardPointerDown={handleCardPointerDown}
          dragCard={dragCard}
          onConfirm={() => {
            setLockedCells((prev) => ({
              left: prev.left.map((row, rowIndex) =>
                row.map((locked, colIndex) =>
                  Boolean(sceneData.left[rowIndex][colIndex]) ? true : locked,
                ),
              ),
              right: prev.right.map((row, rowIndex) =>
                row.map((locked, colIndex) =>
                  Boolean(sceneData.right[rowIndex][colIndex]) ? true : locked,
                ),
              ),
            }))
          }}
        />
        {isDragging && dragCard && (
          <div
            className="fixed z-50 pointer-events-none"
            style={{
              left: dragPosition.x,
              top: dragPosition.y,
              transform: "translate(-50%, -50%)",
            }}
          >
            <div className="border rounded border-blue-500 bg-white w-18 h-24 relative flex-col shadow-lg">
              <div className="hexagon bg-amber-400 size-5 absolute -top-2 -left-2 text-[12px] flex-center text-sx">
                {dragCard.price}
              </div>
              <div
                className="flex w-full text-center justify-center text-[14px] bg-blue-400"
                py-2
              >
                {dragCard.name}
              </div>
              <div className="p-1.5">
                {dragCard.skill.map((skill, skillIndex) => (
                  <div key={skillIndex} className="text-xs mb-1">
                    <div className="font-bold">{skill.name}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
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
  isDragging,
  isActive,
  side,
  row,
  col,
  locked,
  hideHero,
  onPointerDown,
}: {
  hero: I_Hero | undefined
  cellSize: number
  isDragging: boolean
  isActive: boolean
  side: "left" | "right"
  row: number
  col: number
  locked: boolean
  hideHero?: boolean
  onPointerDown?: (e: any) => void
}) => {
  return (
    <div
      data-side={side}
      data-row={row}
      data-col={col}
      className={cn(
        "scene-cell border border-green-600 relative overflow-hidden",
        isActive && "border-yellow-400 bg-yellow-200/70 shadow-lg",
        hero && !locked && "cursor-grab",
        locked && "cursor-not-allowed",
      )}
      style={{
        width: cellSize,
        height: cellSize,
        margin: "-1px 0 0 -1px",
      }}
      onPointerDown={onPointerDown}
    >
      {hero && !hideHero && (
        <div className="absolute inset-0 flex items-center justify-center p-1 pointer-events-none">
          <CardItem
            card={hero}
            className="w-full h-full min-h-0 cursor-default"
          />
        </div>
      )}
    </div>
  )
}
const CardListContent = ({
  cardList,
  price,
  onCardPointerDown,
  dragCard,
  onConfirm,
}: {
  cardList: I_Hero[]
  price: number
  onCardPointerDown: (e: any, card: I_Hero, index: number) => void
  dragCard: I_Hero | null
  onConfirm: () => void
}) => {
  return (
    <div className="flex items-center pt-5">
      <div className=" rounded-full bg-gray-300 size-12 min-w-12 flex items-center justify-center mr-4">
        <span className="text-lg font-bold">{price}</span>
      </div>
      <div
        data-drop-target="hand"
        className="flex items-center space-x-2.5 px-3 w-full"
      >
        {cardList.map((card, index) => (
          <CardItem
            key={index}
            className={cn(dragCard === card && "opacity-0")}
            onCardPointerDown={(e, card) => onCardPointerDown(e, card, index)}
            card={card}
          />
        ))}
      </div>

      <Button className="min-w-4 text-nowrap" onClick={onConfirm}>
        确认
      </Button>
    </div>
  )
}

const CardItem = ({
  className,
  onCardPointerDown,
  card,
}: {
  className?: string

  onCardPointerDown?: (e: any, card: I_Hero) => void
  card: I_Hero
}) => {
  return (
    <div
      className={cn(
        "border rounded border-blue-500 --w-12 w-18 h-24 --h-16 relative flex flex-col cursor-grab",
        className,
      )}
      onPointerDown={(e) => onCardPointerDown && onCardPointerDown(e, card)}
    >
      <div className="hexagon bg-amber-400 size-5 absolute -top-2 -left-2 text-[12px] flex-center text-sx">
        {card.price}
      </div>
      <div
        className="flex w-full text-center justify-center text-[14px] bg-blue-400"
        py-2
      >
        {card.name}
      </div>
      <div className="p-1.5 flex-1 flex flex-col justify-center">
        {card.skill.map((skill, skillIndex) => (
          <div key={skillIndex} className="text-xs mb-1">
            <div className="font-bold">{skill.name}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
