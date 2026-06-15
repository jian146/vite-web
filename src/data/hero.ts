 export interface I_Hero{
    name:string,
    skill:I_Skill[],
    hp:number,//s生命
    attack:number,//攻击
    defense:number,//防御
price:number,//价格
    magicAttack:number|undefined,//魔法攻击
    magicDefense:number,//魔法防御
   
}
interface I_Skill{
    name:string,
     useTime:string   //发动时机
     description:string //技能描述

}
 export const baseHero:I_Hero[]=[
    {
        name: "民兵队长",
        skill: [
            {
                name: "一呼百应",
                useTime: "命中目标后",
                description: "命中目标后召唤民兵",
            },
            {
                name: "协同作战",
                useTime: "协同",
                description: "附件的队友将为你提供3点攻击力",
            },
        ],
        hp: 8,
        price:3,
        attack: 1,
        defense: 0,
        magicAttack: 0,
        magicDefense: 0
    },
    {
        name: "拒马",
        skill: [
            {
                name: "守军",
                useTime: "无法攻击",
                description: "无法攻击",
            },
            {
                name: "荆棘",
                useTime: "收到攻击",
                description: "收到攻击时反弹自身攻击的伤害",
            },
        ],
        hp: 10,
        price:2,
        attack: 3,
        defense: 0,
        magicAttack: 0,
        magicDefense: 0
    },
      {
        name: "圣殿卫士",
        skill: [

            {
                name: "回命",
                useTime: "造成攻击伤害时",
                description: "命中敌方英雄时我方英雄回复所造成伤害的回复",
            },
        ],
        hp: 6,
        price:2,
        attack: 3,
        defense: 0,
        magicAttack: 0,
        magicDefense: 0
    },
      {
        name: "圣甲先锋",
        skill: [

            {
                name: "回命",
                useTime: "造成攻击伤害时",
                description: "命中敌方英雄时我方英雄回复所造成伤害的回复",
            },
        ],
        hp: 6,
        price:2,
        attack: 3,
        defense: 0,
        magicAttack: 0,
        magicDefense: 0
    },
 ]