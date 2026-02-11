import type { Question } from './types';

export const questions: Question[] = [
  // 【T軸】トイレ・生理現象
  {
    id: 1,
    text: '映画のエンドロール中にトイレに行きたくなったら、我慢できずに席を立つことが多い。',
    axis: 'T',
    yesIsPositive: false, // Yes=0点, No=1点 ※反転
  },
  {
    id: 2,
    text: '作業に集中していると、漏らす寸前になるまでトイレに行かない。',
    axis: 'T',
    yesIsPositive: true, // Yes=1点, No=0点
  },
  {
    id: 3,
    text: '外出先でトイレの場所を把握していないと不安だ。',
    axis: 'T',
    yesIsPositive: false, // Yes=0点, No=1点 ※不安＝我慢できない側(0)
  },

  // 【B軸】充電・生存リソース
  {
    id: 4,
    text: 'スマホの充電が20%を切っても「まだいける」と思ってそのまま出かける。',
    axis: 'B',
    yesIsPositive: false, // Yes=0点, No=1点
  },
  {
    id: 5,
    text: 'モバイルバッテリーを常に持ち歩いている、または充電器の場所を把握している。',
    axis: 'B',
    yesIsPositive: true, // Yes=1点, No=0点
  },
  {
    id: 6,
    text: '寝る前に充電し忘れて、起きたら15%だったことが月1回はある。',
    axis: 'B',
    yesIsPositive: false, // Yes=0点, No=1点
  },

  // 【M軸】説明書・権威
  {
    id: 7,
    text: '新しい家電を買った時、説明書は読まずにとりあえず電源を入れる。',
    axis: 'M',
    yesIsPositive: false, // Yes=0点, No=1点
  },
  {
    id: 8,
    text: '新しいアプリやサービスを使う前に、チュートリアルや初回ガイドを全部見る方だ。',
    axis: 'M',
    yesIsPositive: true, // Yes=1点, No=0点
  },
  {
    id: 9,
    text: '利用規約の「同意する」ボタンは、スクロールせずに0.1秒で押す。',
    axis: 'M',
    yesIsPositive: false, // Yes=0点, No=1点
  },

  // 【S軸】対人・店員への態度
  {
    id: 10,
    text: '飲食店で注文が間違っていても、面倒なので黙ってそれを食べる。',
    axis: 'S',
    yesIsPositive: false, // Yes=0点, No=1点
  },
  {
    id: 11,
    text: '美容師に「痒いところありますか？」と聞かれたら、痒くても「大丈夫です」と言う。',
    axis: 'S',
    yesIsPositive: false, // Yes=0点, No=1点
  },
  {
    id: 12,
    text: '店員を呼ぶとき「すいません！」と大きな声で呼ぶことに抵抗がない。',
    axis: 'S',
    yesIsPositive: true, // Yes=1点, No=0点
  },
];
