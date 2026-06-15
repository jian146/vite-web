import newRequest from "@/utils/request"
import {Button} from "antd"
import {useEffect, useRef, useState} from "react"
import "./index.less"
import MyImage from "@/assets/image/my.png"
export default function WordPage() {
  const skills = [
    "【js】熟练使用JavaScript的es6新特性、dom操作、原型链、闭包、class继承类、事件轮询以及面向对象思维",
    "【程序语言】熟练掌握React和react全家桶，了解相关底层双向数据绑定、组件化、自定义hook、diﬀ算法源码的设计思路",
    "【AI编程】trae,cursor",
    "【跨平台应用】熟悉Taro混合开发以及原生微信小程序等发布相关审核流程；",
    "【可视化】熟练使用Echarts、高德地图完成可视化大屏数据展示开发；有canvas原生技术绘图实现对应功能的能力",
    "【后端】熟悉node.js框架和操作数据库mysql包括事务、索引、锁、分库分表，具备一定调优能力",
    "【工程化】熟练掌握前端组件设计思想，有主导设计过部门内部前端组件的经验",
    "【组织协作】具备较强的跨团队协作与推动能力，拥有独立开发能力，拥有服务器部署上线能力",
    "【排险】针对生产环境遇到的问题，具有排查问题和定位问题的能力",
    "【管理】具有1年前端项目管理，工期安排、技术难点demo、任务分配、进度把控、项目架构的能力",
  ]
  const contentList = [
    {
      title: "工作经历",
      list: [
        {
          name: "长沙未来智境科技有限公司",
          position: "react前端工程师",
          time: "2022.10-2026.04",
          list: [
            {
              title: "",
              content: [
                "担任前端组长，编写前端工作计划和排期，管理项目前端团队，搭建平台端、用户端前端框架",
                "整合公司内部的组件库，提高开发效率和组件的复用性。",
                "绘本编辑器的设计与开发,提供画布的编辑与导出。",
                "视频合成模块的设计与开发,支持视频/字幕/音频的编辑与合成。",
                "与后端开发团队紧密配合，完成接口对接，确保前后端有效交互。",
                "与团队成员分享经验和新技术，帮助团队成长。",
              ],
            },
          ],
        },
        {
          name: "长沙乐哈信息股份有限公司",
          position: "web前端工程师",
          time: "2020.06-2022.04",
          list: [
            {
              title: "",
              content: [
                "开发并优化后台管理平台，提高用户体验和工作效率。",
                "设计并实现了商品管理模块，包括SKU和SPU的管理，以及详情页图片的批量上传功能。",
                "湘杏芯苑科普小程序的开发,,实现了用户可以便捷的阅读科普文章。",
                "开发了问卷模块,,提供了问卷的创建编辑以及填写。",
              ],
            },
          ],
        },
        {
          name: "创辉达设计股份有限公司",
          position: "web前端工程师",
          time: "2018.12-2020.06",
          className: "page-break",
          list: [
            {
              title: "",
              content: [
                "数字大屏页、echarts图表和地图页面设计开发，提供数据可视化和交互功能，支持数据实时更新和分析，为决策提供有力支持。",
                "与设计师、产品工程师紧密合作，实现产品前端 UI 和交互方面的开发需求，确保前后端有效交互。",
                "与后端开发团队紧密配合，完成接口对接，确保前后端有效交互。",
                "持续优化前端体验和页面响应速度，并保证兼容性和执行效率。",
                "不定期随访客户，收集对项目的反馈和意见，及时向领导汇报并做出对应方案。",
              ],
            },
          ],
        },
      ],
    },
    {
      title: "项目经历",
      list: [
        {
          name: "Camika AI漫画",
          position: "react前端开发",
          time: "2025.10-2026.04",
          list: [
            {
              title: "使用技术:react,ts ,tailwind,AI,stripe支付,websocket",
              content: [],
            },
            {
              title: "负责内容",
              content: [
                "协调和管理团队成员的工作，分配任务和资源，确保项目进度的控制和优化",
                "公共hook和组件的开发,减少重复的功能与业务的开发",
                "编写软件详细设计文档和软件概要",
                "编写ai处理国际化翻译的脚本，加快翻译效率",
                "编写前端单元测试",
                "上传大文件采用了限制大小和个数和文件格式，实现图像、视频等文件资源的切片上传",
              ],
            },
          ],
        },
        {
          name: "readkidz AI儿童绘本",
          position: "react前端开发",
          time: "2024.10-2025.12",
          list: [
            {
              title:
                "使用技术:react,ts ,tailwind,AI,stripe支付,fabric.js,next.js",
              content: [],
            },
            {
              title: "负责内容",
              content: [
                "公共hook和组件的开发,减少重复的功能与业务的开发",
                "儿童绘本画布编辑器的设计与开发,支持用户拖拽,旋转,缩放等编辑功能",
                "视频合成模块的设计与开发,支持视频/字幕/音频的编辑与合成。",
                "stripe支付模块的设计与开发,支持用户购买套餐和积分充值",
                "对Axios进行二次封装（promise），进行响应拦截，在响应拦截中进行用户登录判断,错误处理提示，以及错误提示框不会重复弹出",
              ],
            },
          ],
        },
        {
          name: "航海战记",
          position: "前端开发",
          time: "2022.12-2023.08",
          list: [
            {
              title: "使用技术:react,less,i18n,谷歌插件,web3",
              content: [],
            },
            {
              title: "负责内容",
              content: [
                "负责制定项目开发规范,包括代码风格、组件设计原则和开发流程，确保团队成员遵循统一的开发标准",
                "负责实现抽卡模块,商场模块,和pve模块的页面的功能与动画效果开发",
                "负责pc和h5端的适配开发,使用响应式设计和媒体查询实现不同设备上的良好展示效果",
              ],
            },
          ],
        },
        {
          name: "湘杏芯苑小程序",
          position: "react前端开发",
          time: "2024.05-2024.07",
          className: "page-break",
          list: [
            {
              title: "使用技术:Taro3,原生小程序,crypt js,小程序分包",
              content: [],
            },
            {
              title: "负责内容",
              content: [
                "负责用户鉴权和数据加密传输",
                "科普文章的设计与开发,提供用户便捷的阅读体验",
              ],
            },
          ],
        },
        {
          name: "长沙市一互联网医院网页",
          position: "react前端开发",
          time: "2024.01-2024.04",
          list: [
            {
              title: "使用技术:react,企业微信,taro2",
              content: [],
            },
            {
              title: "负责内容",
              content: [
                "负责药品购物车和订单模块的设计与开发,使用乐观刷新和防抖的方式提供用户便捷的购物体验",
                "负责低版本的taro2的适配开发,解决了taro2在低版本企业微信中无法使用的问题",
              ],
            },
          ],
        },

        {
          name: "湖南省矿业权监测系统",
          position: "前端开发,.net工程师",
          time: "2018.12-2020.02",
          list: [
            {
              title: "使用技术:.net,sqlServer,echarts,jQuery,bootstrap,Ajax",
              content: [],
            },
            {
              title: "负责内容",
              content: [
                "使用敏捷开发框架快速创建后台页面，实现了用户管理、权限管理、数据统计等功能",
                "通过使用echarts和bootstrap设计开发了数据可视化页面，提供了数据分析和展示功能",
                "通过使用Ajax和jQuery实现了前后端数据交互，确保了系统的高效性和稳定性",
                "通过sql语句优化和数据库设计，在庞大数据的基础上提升了系统的性能和响应速度",
              ],
            },
          ],
        },
      ],
    },
  ]

  const getContent = (str: string) => {
    const list = str.split("\n").filter(Boolean)
    return list.map((item, index) => {
      return item.split(".")[1]
    })
  }
  return (
    <div className="bg-green-100 min-h-screen  ">
      <div className="resume mx-auto bg-white shadow-lg print:shadow-none ">
        {/* 基本信息 */}
        <section className="section relative">
          <h1 className="text-2xl font-bold text-center text-black mb-2">
            钟华剑
          </h1>
          <p className="text-sm text-gray-600 text-center mb-1">
            男 | 28岁 | 长沙 |📧 1469281045@qq.com | 📱 18797403847
          </p>
          <p className="text-sm text-gray-600 text-center">
            7年工作经验 | 求职意向：前端开发工程师 |
          </p>
          <img
            src={MyImage}
            alt="我的照片"
            className="mx-auto size-16 absolute top-0 right-0 object-cover"
          />
        </section>

        {/* 技能 */}
        <section className="section">
          <h2 className="title">专业技能</h2>
          <ul className="list-disc ml-5 text-sm">
            {skills.map((skill, index) => (
              <li className="py-1" key={index}>
                {skill}
              </li>
            ))}
          </ul>
        </section>

        {contentList.map((content, index) => (
          <section key={index} className="section">
            <h2 className="title bold ">{content.title}</h2>
            {content.list.map((item, itemIndex) => (
              <div key={itemIndex} className={`mb-3 ${item.className || ""}`}>
                <p className=" space-x-2 text-base">
                  <span className="font-semibold">{item.name}</span>
                  <span>{item.position}</span>
                  <span>{item.time}</span>
                </p>

                {item.list.map((subItem, subIndex) => (
                  <>
                    {subItem.title && (
                      <p className="mt-2 mb-1 text-sm font-medium">
                        {subItem.title}
                      </p>
                    )}
                    <ol className="list-decimal ml-5 text-sm">
                      {subItem.content.map((contentItem, contentIndex) => (
                        <li key={contentIndex} className="py-1">
                          {contentItem}
                        </li>
                      ))}
                    </ol>
                  </>
                ))}
              </div>
            ))}
          </section>
        ))}
      </div>
    </div>
  )
}
