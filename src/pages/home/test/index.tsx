import newRequest from "@/utils/request"
import {Button} from "antd"
import {useEffect, useRef, useState} from "react"

export default function TestPage() {
  const [chatResult, setChatResult] = useState("")
  const abortControllerRef = useRef<AbortController | null>(null)

  useEffect(() => {
    console.log("TestPage")
    // getUserInfo()
  }, [])

  const chat = async () => {
    abortControllerRef.current?.abort()
    const controller = new AbortController()
    abortControllerRef.current = controller

    setChatResult("")

    try {
      const res = await fetch("/api/ark/chat/stream", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({message: "1+1等于多少"}),
        signal: controller.signal,
      })

      if (!res.ok) {
        console.error("请求失败:", res.status, res.statusText)
        return
      }

      const reader = res.body?.getReader()
      if (!reader) return

      const decoder = new TextDecoder()
      let buffer = ""

      while (true) {
        const {done, value} = await reader.read()
        if (done) break

        buffer += decoder.decode(value, {stream: true})

        // SSE 格式：按行解析 "data: {...}"
        const lines = buffer.split("\n")
        buffer = lines.pop() ?? ""

        for (const line of lines) {
          const trimmed = line.trim()
          if (!trimmed || trimmed === "data: [DONE]") continue
          if (!trimmed.startsWith("data:")) continue

          try {
            const json = JSON.parse(trimmed.slice(5).trim())
            const content = json?.content ?? ""

            if (content) {
              setChatResult((prev) => prev + content)
            }
          } catch {
            // 非 JSON 行直接拼接原始文本
            setChatResult((prev) => prev + trimmed.slice(5).trim())
          }
        }
      }
    } catch (e: any) {
      if (e?.name !== "AbortError") {
        console.error("流式请求异常:", e)
      }
    }
  }

  const getUserInfo = async () => {
    const res = await newRequest({
      url: "/api/user",
      options: {
        method: "GET",
      },
    })
    console.log(res)
  }

  return (
    <div style={{padding: 24}}>
      <div style={{marginBottom: 12, display: "flex", gap: 8}}>
        <Button type="primary" onClick={chat}>
          发送流式请求
        </Button>
        <Button onClick={getUserInfo}>获取用户信息</Button>
      </div>
      {chatResult && (
        <div
          style={{
            padding: 12,
            background: "#f5f5f5",
            color: "black",
            borderRadius: 6,
            whiteSpace: "pre-wrap",
            lineHeight: 1.7,
          }}
        >
          {chatResult}
        </div>
      )}
    </div>
  )
}
