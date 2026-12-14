// 四大單元與八大關卡互動題庫（對應六上健體 L02 第 40–49 頁）
const UNITS = [
  {
    id: 1,
    title: "單元一：藥品分級大解密",
    subtitle: "成藥、指示藥、處方藥與慢性病就醫判斷",
    icon: "🏷️",
    knowledge: [
      "藥品依使用風險性高低分為三級：成藥、指示藥、處方藥。",
      "成藥：安全性高、藥效緩和，可自行購買（如肌肉痠痛貼布、止癢外用藥）。",
      "指示藥：安全性中、藥效中等，須在醫師或藥師指示下購買（如止痛藥、止咳藥、退燒藥、醫療級維他命）。",
      "處方藥：藥效強烈、使用錯誤有危險，須經醫師診斷開立處方才能取得（如高血壓、糖尿病等慢性病藥品）。",
      "初步服藥或處理後若症狀未改善，應盡速就醫；慢性病可使用「連續處方箋」到藥局調劑領藥。"
    ]
  },
  {
    id: 2,
    title: "單元二：藥品保存保衛戰",
    subtitle: "位置、分類、溫度原則與三種包裝保存法",
    icon: "🧰",
    knowledge: [
      "位置原則：放高處且乾燥處避免孩童誤食；連同藥袋放在密封的透明容器內。",
      "分類原則：外用藥和口服藥應分開存放；定期檢查期限，過期藥品應丟棄。",
      "溫度原則：避免高溫、陽光直晒；液體類不可冷凍，保存溫度應在 2～8℃。",
      "泡殼包裝：每次只取出所需藥量，避免提前拆開或讓包裝受損。",
      "藥罐容器：取藥後要轉緊或蓋緊；藥包：拆開即服用完畢，避免提前拆開受潮。"
    ]
  },
  {
    id: 3,
    title: "單元三：過期藥品終結者",
    subtitle: "一般藥物 vs. 五大特殊藥物回收與藥水三部曲",
    icon: "♻️",
    knowledge: [
      "藥水不可倒在馬桶或水槽，以免污染水源與生態。",
      "一般藥水處理三部曲：「放」吸水物質（茶葉、咖啡渣、廢棄衛生紙、報紙）進夾鏈袋或塑膠袋 → 「倒」入藥水後密封 → 「丟」進一般垃圾袋焚化，容器按規定回收。",
      "一般膠囊、錠劑：直接丟進垃圾袋，隨一般垃圾焚化處理。",
      "五大特殊藥物（針劑、抗腫瘤藥物、抗生素、荷爾蒙藥物、管制藥品）不可隨意丟棄，需拿回醫院處理。"
    ]
  },
  {
    id: 4,
    title: "單元四：安心用藥五大核心",
    subtitle: "五不原則、藥袋標示、服藥時間與醫藥師溝通",
    icon: "🛡️",
    knowledge: [
      "能力 1 做身體的主人：面對來路不明藥品遵守「五不原則」——不聽、不信、不買、不吃、不推薦。",
      "能力 2 清楚表達身體狀況：說明不舒服部位、症狀、持續時間，及藥物過敏史、疾病/遺傳病、目前用藥。",
      "能力 3 看清楚藥名和藥物標示：核對藥名、效能、分級、使用禁忌、保存期限、用法與用量。",
      "能力 4 清楚用藥方法與時間：飯前/空腹（飯前 30–60 分或飯後 2 小時）、飯中（吃第一口飯之後吃藥）、飯後（飯後 30–60 分）、睡前（睡前 30–60 分）。",
      "能力 5 與醫、藥師作朋友：有疑問主動詢問；吃藥應配溫開水，不可配巧克力牛奶等飲品。"
    ]
  }
];

const LEVELS = [
  // ==================== 單元一：第 1 關 ====================
  {
    id: 1,
    unitId: 1,
    title: "第 1 關｜家庭藥櫃分級挑戰",
    desc: "把家裡常見的 6 種藥品精準分級，小心「醫療級維他命」和「止痛藥」的陷阱！",
    steps: [
      {
        type: "classify",
        scenario: "大掃除時你打開家庭藥櫃，發現裡面混雜了各種藥品。為了避免家人吃錯藥，請依照台灣藥品分級制度將它們分類！",
        prompt: "請將以下 6 種常見藥品，正確放入對應的藥品分級區：",
        bins: [
          { id: "otc", title: "🟢 成藥", hint: "安全性高、藥效緩和，可自行購買" },
          { id: "btc", title: "🟡 指示藥", hint: "安全性中，須醫師或藥師指示購買" },
          { id: "rx", title: "🔴 處方藥", hint: "藥效強烈，須醫師診斷開立處方" }
        ],
        items: [
          {
            id: "patch",
            label: "🩹 肌肉痠痛貼布",
            answerBin: "otc",
            feedbackWrong: "「肌肉痠痛貼布」藥效緩和、安全性高，屬於可自行購買的【成藥】喔！"
          },
          {
            id: "itch",
            label: "🧴 外用止癢藥膏",
            answerBin: "otc",
            feedbackWrong: "一般輕微蚊蟲叮咬用的「止癢外用藥」屬於【成藥】。"
          },
          {
            id: "painkiller",
            label: "💊 綜合止痛藥 / 退燒藥",
            answerBin: "btc",
            feedbackWrong: "注意！止痛藥、退燒藥、止咳藥屬於【指示藥】，需要經過醫師或藥師指示才購買，不能當糖果隨便買。"
          },
          {
            id: "vit",
            label: "🍊 醫療級維他命",
            answerBin: "btc",
            feedbackWrong: "陷阱題！「醫療級維他命」濃度較高，屬於【指示藥】，不是一般成藥或糖果喔！"
          },
          {
            id: "bp",
            label: "❤️ 高血壓控制藥",
            answerBin: "rx",
            feedbackWrong: "「高血壓藥」是慢性病用藥，藥效強烈且使用錯誤有危險，屬於【處方藥】！"
          },
          {
            id: "dm",
            label: "🩸 糖尿病降血糖藥",
            answerBin: "rx",
            feedbackWrong: "「糖尿病藥」須經醫師專業診斷開立處方，屬於【處方藥】！"
          }
        ]
      },
      {
        type: "scenario",
        scenario: "表哥突然發燒又咳嗽，想直接衝去便利商店買退燒藥和止咳藥，還說「反正是常見感冒藥，跟痠痛貼布一樣吧？」",
        prompt: "身為小藥師，你應該怎麼糾正表哥？",
        options: [
          {
            text: "退燒藥和貼布一樣都是成藥，去超商或藥妝店自己買來吃就好，不用特別問藥師。",
            isCorrect: false,
            feedback: "答錯了！退燒藥、止咳藥屬於「指示藥」，不是成藥，無法在超商隨意購買，也不能自行亂吃。"
          },
          {
            text: "退燒藥和止咳藥屬於「指示藥」，須在醫師或藥師指示下購買。",
            isCorrect: true,
            feedback: "完全正確！止痛藥、止咳藥、退燒藥都屬於「指示藥」，應由醫師或藥師評估症狀後指示購買與使用。"
          },
          {
            text: "退燒藥和止咳藥都屬於「處方藥」，一定要去醫院掛急診才能拿到藥。",
            isCorrect: false,
            feedback: "常見的退燒藥、止咳藥屬於「指示藥」（在醫師或藥師指示下即可於藥局購買），不必掛急診喔！"
          }
        ]
      }
    ]
  },

  // ==================== 單元一：第 2 關 ====================
  {
    id: 2,
    unitId: 1,
    title: "第 2 關｜阿嬤的慢性病危機",
    desc: "面對長輩想省錢自行買藥，以及受傷擦藥沒改善的生活難題，做出正確醫療決策！",
    steps: [
      {
        type: "scenario",
        scenario: "阿嬤患有高血壓，最近藥快吃完了。鄰居阿姨對阿嬤說：「醫師每次開的藥都一樣，下次不用去掛號啦，拿舊藥盒直接去藥局買一買就好！」",
        prompt: "阿嬤覺得好像很省時間，你該怎麼向阿嬤說明？",
        options: [
          {
            text: "高血壓藥是處方藥不能自己買，應由醫師開「連續處方箋」再領藥。",
            isCorrect: true,
            feedback: "太棒了！大多數慢性病用藥屬於處方藥，需醫師專業判斷開立「連續處方箋」，既安全又能省去每次重複掛號的麻煩。"
          },
          {
            text: "只要確認藥名和上次醫院開的一模一樣，就可以請鄰居幫忙多買幾盒囤在家裡備用。",
            isCorrect: false,
            feedback: "非常危險！慢性病處方藥藥效強烈，血壓變化需要醫師定期追蹤調整劑量，絕對不能自行購買或服用他人藥品。"
          },
          {
            text: "為了省錢和避免吃太多藥，把原本一顆的藥剝成兩半吃，慢慢撐到下次看診就好。",
            isCorrect: false,
            feedback: "隨意減半劑量會讓血壓控制不穩，可能引發中風或心血管危險，而且部分藥錠剝半會破壞藥效！"
          }
        ]
      },
      {
        type: "scenario",
        scenario: "週六下午弟弟打籃球扭傷腳踝，媽媽先幫他冰敷並貼了成藥「肌肉痠痛貼布」。到了週一早上，弟弟的腳還是腫得像麵龜、痛到不敢踩地。",
        prompt: "接下來最正確的處理方式是什麼？",
        options: [
          {
            text: "可能是貼布貼太少片了，多貼兩片再搭配止痛藥硬撐去上學觀察看看。",
            isCorrect: false,
            feedback: "過量貼貼布可能造成皮膚過敏或藥物吸收過量，只靠止痛藥壓住疼痛更可能讓骨頭或韌帶傷勢惡化！"
          },
          {
            text: "初步處理後症狀未改善，應盡速就醫讓醫師檢查。",
            isCorrect: true,
            feedback: "答對了！課本提醒：生病或受傷時可先觀察並初步處理，但若「症狀未改善」，一定要盡速就醫，才不會延誤治療。"
          },
          {
            text: "拿阿公以前吃剩的強力消炎處方藥給弟弟吃，消腫速度會比較快。",
            isCorrect: false,
            feedback: "每個人的體質與病症不同，絕不能把別人的處方藥拿來自己吃！"
          }
        ]
      }
    ]
  },

  // ==================== 單元二：第 3 關 ====================
  {
    id: 3,
    unitId: 2,
    title: "第 3 關｜居家醫藥箱大改造",
    desc: "把不同性質的藥品放到最安全的居家位置，別被「冰箱冷凍庫」和「浴室」騙了！",
    steps: [
      {
        type: "classify",
        scenario: "媽媽買了新的透明密封醫藥箱，要重新整理家裡的藥品，請你依照「位置、分類、溫度」三大保存原則，決定每樣東西該放哪裡！",
        prompt: "請將下列 5 個項目放到正確的存放決策區：",
        bins: [
          { id: "high_box", title: "📦 高處乾燥・密封透明箱", hint: "連同藥袋放置，避免孩童誤食" },
          { id: "fridge", title: "❄️ 冰箱冷藏 (2～8℃)", hint: "注意：液體類不可冷凍！" },
          { id: "separate", title: "🚫 絕對NG位置（不可放）", hint: "潮濕、高溫、陽光直晒或過低溫" }
        ],
        items: [
          {
            id: "oral_bag",
            label: "💊 連同藥袋的口服感冒藥",
            answerBin: "high_box",
            feedbackWrong: "口服藥應連同藥袋放入密封透明容器，並放在高處且乾燥處，避免孩童誤食！"
          },
          {
            id: "external_sep",
            label: "🩹 外用藥膏（與口服藥分格放）",
            answerBin: "high_box",
            feedbackWrong: "外用藥要放在高處乾燥的密封箱內，且必須和口服藥「分開存放」避免誤食！"
          },
          {
            id: "syrup_cool",
            label: "🧪 標示須冷藏的液體藥水",
            answerBin: "fridge",
            feedbackWrong: "需要低溫保存的液體類藥品應放在冰箱冷藏（2～8℃），但千萬不可冷凍！"
          },
          {
            id: "freezer",
            label: "🧊 把退燒糖漿放進「冷凍庫」結冰",
            answerBin: "separate",
            feedbackWrong: "液體類藥品「不可冷凍」！冷凍會破壞藥物成分與結構，必須歸類為 NG 行為。"
          },
          {
            id: "bathroom_win",
            label: "🚿 放在浴室洗手台或陽光窗邊",
            answerBin: "separate",
            feedbackWrong: "浴室潮濕、窗邊有高溫與陽光直晒，都會讓藥品快速受潮變質，屬於 NG 存放位置！"
          }
        ]
      }
    ]
  },

  // ==================== 單元二：第 4 關 ====================
  {
    id: 4,
    unitId: 2,
    title: "第 4 關｜包裝拆解與變質排雷",
    desc: "找出三種藥品包裝的錯誤用法，並解決小李騎車跌倒擦過期優碘的感染危機！",
    steps: [
      {
        type: "spot",
        scenario: "你在檢查家人的日常用藥習慣，發現了 6 個做法，其中藏著 4 個會讓藥品受潮、污染或變質的壞習慣！",
        prompt: "請點選出【所有 4 個錯誤的用藥與保存行為】：",
        cards: [
          {
            id: "blister_bad",
            text: "為了出門方便，一次把「泡殼包裝」裡的藥全部擠出來放進普通塑膠袋。",
            isHazard: true,
            feedback: "泡殼包裝應該「每次只取出所需藥量，不讓包裝受損」，提前全部拆開會受潮變質！"
          },
          {
            id: "jar_bad",
            text: "吃完藥罐裡的藥片後，蓋子隨便輕輕蓋上沒有轉緊。",
            isHazard: true,
            feedback: "藥罐容器每次取用後一定要「轉緊或蓋緊」，否則空氣與濕氣跑進去會讓藥品失效。"
          },
          {
            id: "packet_bad",
            text: "診所給的「藥包」，先提前剪開五包倒進碗裡等著吃。",
            isHazard: true,
            feedback: "藥包應該「拆開即服用完畢，避免提前拆開」，提前拆開容易吸濕結塊或弄混劑量。"
          },
          {
            id: "iodine_bad",
            text: "小李跌倒破皮，從雜物箱翻出半年前已過期的優碘直接擦傷口，擦完就不管了。",
            isHazard: true,
            feedback: "雜物箱環境不良且優碘已過期變質！擦過期藥品不只沒效還可能讓傷口感染惡化。"
          },
          {
            id: "blister_good",
            text: "服用泡殼包裝藥品時，只壓出當次要吃的 1 顆，其餘保留原包裝。",
            isHazard: false,
            feedback: "這是正確的泡殼包裝保存方式，不需要勾選為錯誤喔！"
          },
          {
            id: "check_exp_good",
            text: "定期檢查醫藥箱有效期限，發現過期或變質就挑出來準備處理掉。",
            isHazard: false,
            feedback: "這是非常好的習慣，不是錯誤行為！"
          }
        ]
      },
      {
        type: "scenario",
        scenario: "承上題，小李騎腳踏車跌倒後腳跟破皮，當時僅沖洗傷口並擦了雜物箱裡的過期優碘，數天後傷口紅腫發膿、疑似感染！",
        prompt: "現在小李應該怎麼做才能避免傷口感染繼續惡化？",
        options: [
          {
            text: "再多擦幾層家裡的其他外傷藥膏把傷口蓋住，過幾天就會自己癒合了。",
            isCorrect: false,
            feedback: "傷口已經出現感染跡象，亂擦來路不明或非對應藥膏會更嚴重！"
          },
          {
            text: "丟棄過期優碘並盡速就醫治療，再重新整理家中醫藥箱。",
            isCorrect: true,
            feedback: "正確！傷口感染應立即就醫由醫師清創與治療，並檢查家中藥品期限、將外用藥妥善保存於乾燥密封箱中。"
          },
          {
            text: "先用熱水用力刷洗傷口表面，再貼上家裡的肌肉痠痛貼布保護傷口。",
            isCorrect: false,
            feedback: "熱水刷洗與貼痠痛貼布都會嚴重刺激傷口並加重感染！"
          }
        ]
      }
    ]
  },

  // ==================== 單元三：第 5 關 ====================
  {
    id: 5,
    unitId: 3,
    title: "第 5 關｜這顆藥該丟哪裡？",
    desc: "清理過期藥品時，哪些可以當一般垃圾焚化？哪些絕對必須「拿回醫院」？",
    steps: [
      {
        type: "classify",
        scenario: "年底大掃除，全家清出 6 種過期或不再使用的藥品。請你擔任環保與醫療把關員，精準分流！",
        prompt: "請將下列 6 種藥品放到正確的處理去處：",
        bins: [
          { id: "trash", title: "🗑️ 一般垃圾焚化（或先密封處理）", hint: "一般膠囊、錠劑，或經密封的藥水" },
          { id: "hospital", title: "🏥 必須拿回醫院回收", hint: "五大特殊藥物，不可隨意丟棄！" }
        ],
        items: [
          {
            id: "normal_tab",
            label: "💊 過期的普通退燒錠劑／膠囊",
            answerBin: "trash",
            feedbackWrong: "一般的膠囊、錠劑可直接丟進垃圾袋，隨一般垃圾焚化處理。"
          },
          {
            id: "abx",
            label: "🦠 沒吃完的「抗生素」藥丸",
            answerBin: "hospital",
            feedbackWrong: "小心！【抗生素】屬於五大特殊藥物之一，不可當一般垃圾丟棄，須拿回醫院！（且提醒：抗生素通常應依醫囑吃完療程）"
          },
          {
            id: "needle",
            label: "💉 爺爺用過的「胰島素針劑」",
            answerBin: "hospital",
            feedbackWrong: "【針劑】屬於特殊藥物與醫療廢棄物，直接丟垃圾桶會刺傷清潔人員，必須拿回醫院！"
          },
          {
            id: "hormone",
            label: "🧬 過期的「荷爾蒙藥物」",
            answerBin: "hospital",
            feedbackWrong: "【荷爾蒙藥物】會影響環境生態，屬於須拿回醫院處理的五大特殊藥物！"
          },
          {
            id: "chemo_ctrl",
            label: "⚠️ 抗腫瘤藥物 / 管制藥品",
            answerBin: "hospital",
            feedbackWrong: "【抗腫瘤藥物】與【管制藥品】都屬於高風險特殊藥物，一定要拿回醫院！"
          },
          {
            id: "sealed_syrup",
            label: "🧃 已用夾鏈袋+茶葉渣吸乾密封的一般感冒藥水",
            answerBin: "trash",
            feedbackWrong: "一般藥水只要用吸水物質吸乾並密封好，袋子就可以丟進一般垃圾袋焚化（空藥瓶再按規定回收）！"
          }
        ]
      }
    ]
  },

  // ==================== 單元三：第 6 關 ====================
  {
    id: 6,
    unitId: 3,
    title: "第 6 關｜藥水處理三部曲實戰",
    desc: "阻止家人把藥水倒進水槽，並親手完成正確的「放 → 倒 → 丟」密封處理！",
    steps: [
      {
        type: "scenario",
        scenario: "媽媽拿著半瓶過期的止咳藥水走向廚房，準備打開水龍頭直接倒進水槽沖掉，說「這樣瓶子才好洗乾淨拿去回收」。",
        prompt: "你該怎麼做？",
        options: [
          {
            text: "阻止媽媽！藥水倒水槽或馬桶會污染水源，應先吸乾密封再丟棄。",
            isCorrect: true,
            feedback: "太棒了！藥水絕對不能倒進馬桶或水槽，因為污水處理廠無法完全過濾藥物成分，會殘留污染環境！"
          },
          {
            text: "倒進廚房水槽確實會卡住水管，那改倒進廁所馬桶沖掉應該就沒事了。",
            isCorrect: false,
            feedback: "不管是水槽還是馬桶，最後都會進入排水與河川系統，兩者都絕對不能倒！"
          },
          {
            text: "既然不能倒出來，那就直接把整瓶沒開蓋的藥水丟進塑膠資源回收桶。",
            isCorrect: false,
            feedback: "藥水未倒出密封就連瓶丟回收，在壓縮過程會破裂外漏，污染環境也增加清潔人員危險。"
          }
        ]
      },
      {
        type: "sequence",
        scenario: "媽媽把藥水交給你處理。請依照課本教的藥水處理流程，排出正確的執行順序！",
        prompt: "請依序點選步驟卡片，排出正確的【1 → 2 → 3 → 4】流程：",
        items: [
          {
            id: "s1",
            label: "【放】把茶葉渣、咖啡渣、廢棄衛生紙或報紙等吸水物質，放進夾鏈袋或塑膠袋中",
            correctOrder: 1
          },
          {
            id: "s2",
            label: "【倒】把過期藥水倒入裝有吸水物質的袋中",
            correctOrder: 2
          },
          {
            id: "s3",
            label: "【封】將夾鏈袋或塑膠袋確實密封好，避免藥水漏出",
            correctOrder: 3
          },
          {
            id: "s4",
            label: "【丟】密封袋丟進一般垃圾袋焚化，空藥水容器依規定清洗回收",
            correctOrder: 4
          }
        ]
      }
    ]
  },

  // ==================== 單元四：第 7 關 ====================
  {
    id: 7,
    unitId: 4,
    title: "第 7 關｜神藥破解 ＆ 藥袋放大鏡",
    desc: "識破群組誇大不實的廣告，並精準核對藥袋標示與「飯前／飯中／飯後／睡前」服藥時間！",
    steps: [
      {
        type: "spot",
        scenario: "阿公在通訊軟體群組收到一則訊息：「祖傳強效神藥！保證把糖尿病完全治好，免看醫生，買五盒送一盒！」。同時朋友也推薦你吃一款來路不明的強效感冒藥。",
        prompt: "為了守住「能力 1：做身體的主人（五不原則）」，請選出所有【正確的應對行動】（共 3 項）：",
        cards: [
          {
            id: "rule_no_listen_believe",
            text: "【不聽、不信】誇大「完全治好糖尿病」的廣告話術，不被誤導。",
            isHazard: true,
            feedback: "這是「五不原則」中的不聽、不信，非常正確！"
          },
          {
            id: "rule_no_buy_eat",
            text: "【不買、不吃】來路不明的網路神藥或朋友私下推薦的強效藥。",
            isHazard: true,
            feedback: "來路不明的藥品成分標示不清，堅決不買、不吃才能保護自己！"
          },
          {
            id: "rule_no_rec",
            text: "【不推薦】給親友，並提醒阿公有慢性病應找醫師診斷。",
            isHazard: true,
            feedback: "不只自己不吃，也不推薦給別人，這才是完整的「五不原則」！"
          },
          {
            id: "bad_try_one",
            text: "先買一盒吃吃看，有效再繼續吃，沒效就算了。",
            isHazard: false,
            feedback: "錯！來路不明的藥品可能含違法成分或重金屬，吃一顆都可能傷腎傷肝！"
          },
          {
            id: "bad_share",
            text: "看起來很厲害，先轉傳給其他親戚參考。",
            isHazard: false,
            feedback: "錯！隨意轉傳就是違反「不推薦」原則，會害到更多親友！"
          }
        ]
      },
      {
        type: "classify",
        scenario: "領藥回家後，你發揮「能力 3：看清楚藥袋標示」與「能力 4：清楚用藥時間」的本領。這四種藥物分別註明了不同的服藥時機，請幫家人排進正確的時間點！",
        prompt: "假設早餐時間是 07:30～07:50、晚餐是 18:00、睡覺是 22:00，請將 4 種用藥說明配對到正確意義：",
        bins: [
          { id: "before_meal", title: "⏰ 飯前（空腹）用藥", hint: "飯前 30～60 分鐘或飯後 2 小時" },
          { id: "during_meal", title: "🍚 飯中用藥", hint: "吃第一口飯之後吃藥" },
          { id: "after_meal", title: "🍽️ 飯後用藥", hint: "飯後 30～60 分鐘服藥" },
          { id: "bedtime", title: "🌙 睡前用藥", hint: "睡前 30～60 分鐘服藥" }
        ],
        items: [
          {
            id: "t_before",
            label: "07:00（早餐前 30 分鐘）空腹服用",
            answerBin: "before_meal",
            feedbackWrong: "「飯前（空腹）用藥」是指飯前 30～60 分鐘（或飯後 2 小時），所以 07:00 是飯前用藥！"
          },
          {
            id: "t_during",
            label: "07:31（剛吃第一口早餐後）立刻服藥",
            answerBin: "during_meal",
            feedbackWrong: "注意這是最容易搞錯的！「吃第一口飯之後吃藥」才叫【飯中用藥】！"
          },
          {
            id: "t_after",
            label: "08:30（吃完早餐約 40 分鐘後）服藥",
            answerBin: "after_meal",
            feedbackWrong: "「飯後用藥」不是吃完飯馬上吞，而是【飯後 30～60 分鐘】服藥（如 08:30）。"
          },
          {
            id: "t_bed",
            label: "21:30（準備上床睡覺前 30 分鐘）服藥",
            answerBin: "bedtime",
            feedbackWrong: "「睡前用藥」是指睡前 30～60 分鐘服藥，讓藥效在睡眠時間穩定發揮。"
          }
        ]
      }
    ]
  },

  // ==================== 單元四：第 8 關 ====================
  {
    id: 8,
    unitId: 4,
    title: "第 8 關｜最終魔王關：小藥師看診大考驗",
    desc: "綜合運用用藥五大核心能力，完成「看診表達 → 與醫師溝通回診 → 正確服藥」最終挑戰！",
    steps: [
      {
        type: "scenario",
        scenario: "【情境一：門診看醫師】你因為喉嚨痛、發燒去看醫師。醫師問你：「哪裡不舒服？」",
        prompt: "為了做到「能力 2：清楚表達自己的身體狀況」，下列哪一種回答最完整且能幫醫師做出準確判斷？",
        options: [
          {
            text: "「我應該是重感冒了，請幫我開藥效強一點的消炎藥和止痛藥，我想趕快好起來。」",
            isCorrect: false,
            feedback: "這樣太籠統了！醫師需要知道具體症狀、持續時間與過敏史，不能只要求「開強一點的藥」。"
          },
          {
            text: "「喉嚨痛三天，曾對止痛藥過敏，家有高血壓史，目前未用藥。」",
            isCorrect: true,
            feedback: "滿分回答！清楚說出「部位、症狀、持續時間」，並主動告知「藥物過敏史、家族遺傳病與目前用藥」，醫師才能安全開藥！"
          },
          {
            text: "「就喉嚨不太舒服、有點發燒而已啦，以前吃感冒藥好像都沒什麼問題，應該還好。」",
            isCorrect: false,
            feedback: "沒有說明持續時間，也沒有確認藥物過敏與目前用藥，容易增加用藥風險！"
          }
        ]
      },
      {
        type: "scenario",
        scenario: "【情境二：與醫、藥師作朋友】醫師診斷後說：「你的扁桃腺發炎，我先開消炎藥，你吃五天後再回診呵！」但你突然想到第五天剛好要參加校外教學，無法來回診。",
        prompt: "這時你應該怎麼做？",
        options: [
          {
            text: "不敢打擾忙碌的醫師，決定自己一天少吃一包藥，拖到第七天放學再偷偷來掛號。",
            isCorrect: false,
            feedback: "消炎藥（常含抗生素）隨意中斷或少吃可能造成治療不完全或細菌產生抗藥性！"
          },
          {
            text: "主動向醫師反映第五天無法回診，詢問是否能調整日期或藥量。",
            isCorrect: true,
            feedback: "太棒了！做到「能力 5：與醫、藥師作朋友」，有任何行程或用藥困難都要主動詢問溝通！"
          },
          {
            text: "先拿藥回家乖乖吃三天，只要覺得喉嚨不痛了就可以自己停藥，也不用特別回診了。",
            isCorrect: false,
            feedback: "症狀緩解不代表發炎已完全消除，擅自停藥很容易復發！"
          }
        ]
      },
      {
        type: "scenario",
        scenario: "【情境三：回家服藥關卡】領完藥回家，弟弟也剛好要吃藥。弟弟覺得藥好苦，準備倒一杯「巧克力牛奶」配藥喝下去！",
        prompt: "你該如何立刻勸阻弟弟並說明原因？",
        options: [
          {
            text: "沒關係，只要弟弟願意把苦苦的藥吞下去，配巧克力牛奶、果汁或熱紅茶都一樣有效。",
            isCorrect: false,
            feedback: "錯！牛奶中的鈣質或飲料中的成分可能會與藥物產生交互作用，降低藥效或引起副作用！"
          },
          {
            text: "「不行！飲料會影響藥效或產生交互作用，吃藥要配溫開水。」",
            isCorrect: true,
            feedback: "完美通關！服藥應搭配適量溫開水，避免與牛奶、茶、咖啡、果汁或葡萄柚汁一起服用，確保用藥安全！"
          },
          {
            text: "先幫弟弟把藥錠全部磨成細粉，再倒進巧克力牛奶裡攪拌均勻喝掉就不會苦了。",
            isCorrect: false,
            feedback: "部分藥錠（如緩釋錠、腸溶錠）不可磨粉，且依然會與巧克力牛奶產生交互作用，非常不妥！"
          }
        ]
      }
    ]
  }
];


// 安心用藥大作戰：闖關引擎與互動邏輯
(function () {
  const STORAGE_KEY = "med_quest_v1";

  const state = {
    playerName: "",
    cleared: {}, // { [levelId]: bestHearts }
    freePlay: false
  };

  let session = null; // { level, stepIndex, hp, stepData }

  // DOM 參照
  const el = {
    screenMap: document.getElementById("screen-map"),
    screenLevel: document.getElementById("screen-level"),
    screenCert: document.getElementById("screen-cert"),
    btnHome: document.getElementById("btn-home"),
    btnKnowledge: document.getElementById("btn-knowledge"),
    btnResetProgress: document.getElementById("btn-reset-progress"),
    knowledgeCount: document.getElementById("knowledge-count"),
    toggleFreePlay: document.getElementById("toggle-free-play"),
    hudProgressText: document.getElementById("hud-progress-text"),
    hudProgressFill: document.getElementById("hud-progress-fill"),
    playerName: document.getElementById("player-name"),
    btnStartNext: document.getElementById("btn-start-next"),
    statCleared: document.getElementById("stat-cleared"),
    statStars: document.getElementById("stat-stars"),
    unitGrid: document.getElementById("unit-grid"),
    certBanner: document.getElementById("cert-banner"),
    btnOpenCert: document.getElementById("btn-open-cert"),
    levelUnitBadge: document.getElementById("level-unit-badge"),
    levelStepBadge: document.getElementById("level-step-badge"),
    levelTitle: document.getElementById("level-title"),
    levelDesc: document.getElementById("level-desc"),
    hpHearts: document.getElementById("hp-hearts"),
    stageContainer: document.getElementById("stage-container"),
    feedbackModal: document.getElementById("feedback-modal"),
    modalIcon: document.getElementById("modal-icon"),
    modalTitle: document.getElementById("modal-title"),
    modalBody: document.getElementById("modal-body"),
    modalActions: document.getElementById("modal-actions"),
    knowledgeModal: document.getElementById("knowledge-modal"),
    knowledgeList: document.getElementById("knowledge-list"),
    btnCloseKnowledge: document.getElementById("btn-close-knowledge"),
    certName: document.getElementById("cert-name"),
    certLevels: document.getElementById("cert-levels"),
    certStars: document.getElementById("cert-stars"),
    certDate: document.getElementById("cert-date"),
    btnPrintCert: document.getElementById("btn-print-cert"),
    btnCertBack: document.getElementById("btn-cert-back"),
    btnCertReset: document.getElementById("btn-cert-reset")
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        state.playerName = parsed.playerName || "";
        state.cleared = parsed.cleared || {};
      }
    } catch (_) {}
    el.playerName.value = state.playerName;
  }

  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          playerName: state.playerName,
          cleared: state.cleared
        })
      );
    } catch (_) {}
  }

  function isUnitUnlocked(unitId) {
    const unitLevels = LEVELS.filter((l) => l.unitId === unitId);
    return unitLevels.every((l) => state.cleared[l.id] > 0);
  }

  function isLevelUnlocked(levelId) {
    if (state.freePlay) return true;
    if (levelId === 1) return true;
    return Boolean(state.cleared[levelId - 1]);
  }

  function getNextPlayableLevelId() {
    for (const lv of LEVELS) {
      if (!state.cleared[lv.id]) return lv.id;
    }
    return 1;
  }

  function showScreen(name) {
    el.screenMap.classList.toggle("active", name === "map");
    el.screenLevel.classList.toggle("active", name === "level");
    el.screenCert.classList.toggle("active", name === "cert");
    el.btnHome.style.display = name === "map" ? "none" : "inline-flex";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderMap() {
    const clearedCount = Object.keys(state.cleared).length;
    const totalStars = Object.values(state.cleared).reduce((a, b) => a + b, 0);
    const unlockedUnits = UNITS.filter((u) => isUnitUnlocked(u.id)).length;

    el.hudProgressText.textContent = `${clearedCount} / ${LEVELS.length} 關`;
    el.hudProgressFill.style.width = `${(clearedCount / LEVELS.length) * 100}%`;
    el.statCleared.textContent = `${clearedCount}/${LEVELS.length}`;
    el.statStars.textContent = `${totalStars}/${LEVELS.length * 3}`;
    el.knowledgeCount.textContent = unlockedUnits;

    const nextId = getNextPlayableLevelId();
    if (clearedCount === LEVELS.length) {
      el.btnStartNext.textContent = "🏆 查看小藥師結業證書";
      el.certBanner.classList.remove("hidden");
    } else {
      el.btnStartNext.textContent = `🚀 挑戰第 ${nextId} 關`;
      el.certBanner.classList.add("hidden");
    }

    el.unitGrid.innerHTML = "";
    UNITS.forEach((unit) => {
      const card = document.createElement("div");
      card.className = "unit-card";
      const unitLevels = LEVELS.filter((l) => l.unitId === unit.id);

      card.innerHTML = `
        <div class="unit-card-header">
          <div class="unit-icon">${unit.icon}</div>
          <div>
            <h3>${unit.title}</h3>
            <p>${unit.subtitle}</p>
          </div>
        </div>
        <div class="level-list"></div>
      `;

      const listEl = card.querySelector(".level-list");
      unitLevels.forEach((lv) => {
        const clearedHearts = state.cleared[lv.id] || 0;
        const unlocked = isLevelUnlocked(lv.id);
        const btn = document.createElement("button");
        btn.className = `level-node ${clearedHearts ? "completed" : unlocked ? "unlocked" : "locked"}`;
        btn.disabled = !unlocked;

        const statusText = clearedHearts
          ? `✅ 已過關 (${"❤️".repeat(clearedHearts)})`
          : unlocked
          ? "▶️ 開始挑戰"
          : "🔒 尚未解鎖";

        btn.innerHTML = `
          <div>
            <div class="level-node-title">${lv.title}</div>
            <div class="level-node-sub">${lv.desc}</div>
          </div>
          <div class="level-node-status">${statusText}</div>
        `;

        if (unlocked) {
          btn.addEventListener("click", () => startLevel(lv.id));
        }
        listEl.appendChild(btn);
      });

      el.unitGrid.appendChild(card);
    });
  }

  function startLevel(levelId) {
    const level = LEVELS.find((l) => l.id === levelId);
    if (!level) return;
    session = {
      level,
      stepIndex: 0,
      hp: 3,
      stepData: null
    };
    showScreen("level");
    renderStep();
  }

  function renderHearts() {
    const alive = "❤️".repeat(Math.max(0, session.hp));
    const dead = "🖤".repeat(Math.max(0, 3 - session.hp));
    el.hpHearts.textContent = alive + dead;
  }

  function renderStep() {
    const { level, stepIndex } = session;
    const step = level.steps[stepIndex];
    const unit = UNITS.find((u) => u.id === level.unitId);

    el.levelUnitBadge.textContent = `${unit.icon} ${unit.title}`;
    el.levelStepBadge.textContent = `關卡任務 ${stepIndex + 1} / ${level.steps.length}`;
    el.levelTitle.textContent = level.title;
    el.levelDesc.textContent = level.desc;
    renderHearts();

    el.stageContainer.innerHTML = "";

    const scenarioDiv = document.createElement("div");
    scenarioDiv.className = "scenario-banner";
    scenarioDiv.innerHTML = `<strong>📖 生活情境：</strong>${step.scenario}`;
    el.stageContainer.appendChild(scenarioDiv);

    const promptP = document.createElement("p");
    promptP.className = "prompt-question";
    promptP.textContent = step.prompt;
    el.stageContainer.appendChild(promptP);

    if (step.type === "classify") {
      renderClassifyStep(step);
    } else if (step.type === "scenario") {
      renderScenarioStep(step);
    } else if (step.type === "spot") {
      renderSpotStep(step);
    } else if (step.type === "sequence") {
      renderSequenceStep(step);
    }
  }

  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // ---------- 題型 1：分類題 ----------
  function renderClassifyStep(step) {
    if (!session.stepData || session.stepData.stepRef !== step) {
      session.stepData = {
        stepRef: step,
        shuffledItems: shuffleArray(step.items),
        selectedChipId: null,
        assignments: {} // { [itemId]: binId }
      };
    }
    const data = session.stepData;

    const pool = document.createElement("div");
    pool.className = "classify-pool";
    const unplaced = data.shuffledItems.filter((it) => !data.assignments[it.id]);

    if (unplaced.length === 0) {
      pool.innerHTML = `<span class="helper-tip">✅ 所有項目都已放入分類區，請按下方「檢查分類」確認答案！</span>`;
    } else {
      unplaced.forEach((it) => {
        pool.appendChild(createClassifyChip(it, data));
      });
    }
    el.stageContainer.appendChild(pool);

    const binsGrid = document.createElement("div");
    binsGrid.className = `bins-grid ${data.selectedChipId ? "has-selection" : ""}`;

    step.bins.forEach((bin) => {
      const box = document.createElement("div");
      box.className = "bin-box";
      box.innerHTML = `
        <div class="bin-title">${bin.title}</div>
        <div class="bin-hint">${bin.hint}</div>
        <div class="bin-items"></div>
      `;

      const itemsWrap = box.querySelector(".bin-items");
      step.items
        .filter((it) => data.assignments[it.id] === bin.id)
        .forEach((it) => {
          const chip = createClassifyChip(it, data);
          chip.title = "點擊可移回上方或改放其他區";
          itemsWrap.appendChild(chip);
        });

      box.addEventListener("click", (e) => {
        if (e.target.closest(".drag-chip")) return;
        if (data.selectedChipId) {
          data.assignments[data.selectedChipId] = bin.id;
          data.selectedChipId = null;
          renderStep();
        }
      });

      box.addEventListener("dragover", (e) => {
        e.preventDefault();
        box.classList.add("drag-over");
      });
      box.addEventListener("dragleave", () => box.classList.remove("drag-over"));
      box.addEventListener("drop", (e) => {
        e.preventDefault();
        box.classList.remove("drag-over");
        const itemId = e.dataTransfer.getData("text/plain");
        if (itemId) {
          data.assignments[itemId] = bin.id;
          data.selectedChipId = null;
          renderStep();
        }
      });

      binsGrid.appendChild(box);
    });
    el.stageContainer.appendChild(binsGrid);

    const footer = document.createElement("div");
    footer.className = "stage-footer";
    footer.innerHTML = `<span class="helper-tip">💡 操作提示：點選項目卡片（亮起黃色）後，再點目標分類框即可放入（電腦也可拖曳）。</span>`;

    const submitBtn = document.createElement("button");
    submitBtn.className = "btn-primary";
    submitBtn.textContent = "檢查分類結果";
    submitBtn.disabled = unplaced.length > 0;
    submitBtn.addEventListener("click", () => {
      const wrongItems = step.items.filter(
        (it) => data.assignments[it.id] !== it.answerBin
      );
      if (wrongItems.length === 0) {
        handleStepSuccess("分類完全正確！每一項藥品都找到了最安全的位置。");
      } else {
        // 只把答錯的項目退回上方待重選
        wrongItems.forEach((it) => delete data.assignments[it.id]);
        const msg = wrongItems.map((it) => `• ${it.feedbackWrong}`).join("<br>");
        handleStepWrong(
          `有 ${wrongItems.length} 個項目放錯位置囉（已退回上方待重新分類）：<br><br>${msg}`
        );
      }
    });

    footer.appendChild(submitBtn);
    el.stageContainer.appendChild(footer);
  }

  function createClassifyChip(item, data) {
    const chip = document.createElement("div");
    chip.className = `drag-chip ${data.selectedChipId === item.id ? "active-chip" : ""}`;
    chip.textContent = item.label;
    chip.draggable = true;

    chip.addEventListener("dragstart", (e) => {
      e.dataTransfer.setData("text/plain", item.id);
      data.selectedChipId = item.id;
    });

    chip.addEventListener("click", (e) => {
      e.stopPropagation();
      if (data.assignments[item.id] && data.selectedChipId !== item.id) {
        delete data.assignments[item.id];
        data.selectedChipId = item.id;
      } else if (data.selectedChipId === item.id) {
        data.selectedChipId = null;
      } else {
        data.selectedChipId = item.id;
      }
      renderStep();
    });
    return chip;
  }

  // ---------- 題型 2：情境決策 ----------
  function renderScenarioStep(step) {
    if (!session.stepData || session.stepData.stepRef !== step) {
      session.stepData = {
        stepRef: step,
        shuffledOptions: shuffleArray(step.options),
        selectedIndex: null
      };
    }
    const data = session.stepData;
    const keys = ["A", "B", "C", "D"];

    const grid = document.createElement("div");
    grid.className = "options-grid";

    data.shuffledOptions.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.className = `option-btn ${data.selectedIndex === idx ? "selected" : ""}`;
      btn.innerHTML = `<span class="option-key">${keys[idx]}</span><span>${opt.text}</span>`;
      btn.addEventListener("click", () => {
        data.selectedIndex = idx;
        renderStep();
      });
      grid.appendChild(btn);
    });
    el.stageContainer.appendChild(grid);

    const footer = document.createElement("div");
    footer.className = "stage-footer";
    footer.innerHTML = `<span class="helper-tip">💡 仔細想一想生活後果，選出最安全正確的作法。</span>`;

    const submitBtn = document.createElement("button");
    submitBtn.className = "btn-primary";
    submitBtn.textContent = "送出決定";
    submitBtn.disabled = data.selectedIndex === null;
    submitBtn.addEventListener("click", () => {
      const chosen = data.shuffledOptions[data.selectedIndex];
      if (chosen.isCorrect) {
        handleStepSuccess(chosen.feedback);
      } else {
        handleStepWrong(chosen.feedback);
      }
    });

    footer.appendChild(submitBtn);
    el.stageContainer.appendChild(footer);
  }

  // ---------- 題型 3：找碴 / 多選 ----------
  function renderSpotStep(step) {
    if (!session.stepData || session.stepData.stepRef !== step) {
      session.stepData = {
        stepRef: step,
        shuffledCards: shuffleArray(step.cards),
        pickedIds: new Set()
      };
    }
    const data = session.stepData;

    const grid = document.createElement("div");
    grid.className = "spot-grid";

    data.shuffledCards.forEach((c) => {
      const isPicked = data.pickedIds.has(c.id);
      const btn = document.createElement("button");
      btn.className = `spot-card ${isPicked ? "picked" : ""}`;
      btn.innerHTML = `<span>${isPicked ? "🚨" : "⬜"}</span><span>${c.text}</span>`;
      btn.addEventListener("click", () => {
        if (isPicked) data.pickedIds.delete(c.id);
        else data.pickedIds.add(c.id);
        renderStep();
      });
      grid.appendChild(btn);
    });
    el.stageContainer.appendChild(grid);

    const footer = document.createElement("div");
    footer.className = "stage-footer";
    footer.innerHTML = `<span class="helper-tip">💡 已選取 ${data.pickedIds.size} 項（請仔細核對，漏選或誤選都會扣愛心喔！）</span>`;

    const submitBtn = document.createElement("button");
    submitBtn.className = "btn-primary";
    submitBtn.textContent = "確認送出";
    submitBtn.disabled = data.pickedIds.size === 0;
    submitBtn.addEventListener("click", () => {
      const targets = step.cards.filter((c) => c.isHazard);
      const missed = targets.filter((c) => !data.pickedIds.has(c.id));
      const falseAlarm = step.cards.filter(
        (c) => !c.isHazard && data.pickedIds.has(c.id)
      );

      if (missed.length === 0 && falseAlarm.length === 0) {
        const summary = targets.map((c) => `• ${c.feedback}`).join("<br>");
        handleStepSuccess(`全部抓出來了！<br><br>${summary}`);
      } else {
        const hints = [];
        if (missed.length > 0) {
          hints.push(`還有 <strong>${missed.length}</strong> 個目標沒有選到喔！`);
        }
        falseAlarm.forEach((c) => hints.push(`• ${c.feedback}`));
        handleStepWrong(hints.join("<br>"));
      }
    });

    footer.appendChild(submitBtn);
    el.stageContainer.appendChild(footer);
  }

  // ---------- 題型 4：步驟排序 ----------
  function renderSequenceStep(step) {
    if (!session.stepData || session.stepData.stepRef !== step) {
      // 打亂顯示順序，確保不會剛好直接是正確順序
      let shuffled = shuffleArray(step.items);
      if (shuffled.every((it, idx) => it.correctOrder === idx + 1)) {
        shuffled = shuffleArray(step.items);
        if (shuffled.every((it, idx) => it.correctOrder === idx + 1) && shuffled.length > 1) {
          [shuffled[0], shuffled[1]] = [shuffled[1], shuffled[0]];
        }
      }
      session.stepData = {
        stepRef: step,
        shuffled,
        orderIds: []
      };
    }
    const data = session.stepData;

    const slotsWrap = document.createElement("div");
    slotsWrap.className = "sequence-slots";

    for (let i = 0; i < step.items.length; i++) {
      const slot = document.createElement("div");
      slot.className = "seq-slot";
      const assignedId = data.orderIds[i];
      const item = assignedId
        ? step.items.find((it) => it.id === assignedId)
        : null;

      slot.innerHTML = `<div class="seq-num">${i + 1}</div>`;
      if (item) {
        const chip = document.createElement("div");
        chip.className = "drag-chip";
        chip.textContent = item.label;
        chip.title = "點擊可取消此步驟";
        chip.addEventListener("click", () => {
          data.orderIds.splice(i, 1);
          renderStep();
        });
        slot.appendChild(chip);
      } else {
        const placeholder = document.createElement("span");
        placeholder.className = "helper-tip";
        placeholder.textContent = "請從下方點選對應步驟...";
        slot.appendChild(placeholder);
      }
      slotsWrap.appendChild(slot);
    }
    el.stageContainer.appendChild(slotsWrap);

    const pool = document.createElement("div");
    pool.className = "classify-pool";
    const remaining = data.shuffled.filter(
      (it) => !data.orderIds.includes(it.id)
    );
    if (remaining.length === 0) {
      pool.innerHTML = `<span class="helper-tip">✅ 步驟已排完，請按「檢查順序」！</span>`;
    } else {
      remaining.forEach((it) => {
        const chip = document.createElement("div");
        chip.className = "drag-chip";
        chip.textContent = it.label;
        chip.addEventListener("click", () => {
          data.orderIds.push(it.id);
          renderStep();
        });
        pool.appendChild(chip);
      });
    }
    el.stageContainer.appendChild(pool);

    const footer = document.createElement("div");
    footer.className = "stage-footer";
    footer.innerHTML = `<span class="helper-tip">💡 依序點擊下方卡片即可填入 1～${step.items.length} 步驟；點上方卡片可移除重排。</span>`;

    const submitBtn = document.createElement("button");
    submitBtn.className = "btn-primary";
    submitBtn.textContent = "檢查順序";
    submitBtn.disabled = data.orderIds.length < step.items.length;
    submitBtn.addEventListener("click", () => {
      const isAllRight = data.orderIds.every((id, idx) => {
        const it = step.items.find((x) => x.id === id);
        return it.correctOrder === idx + 1;
      });
      if (isAllRight) {
        handleStepSuccess(
          "順序完全正確！「放吸水物 → 倒藥水 → 密封 → 丟一般垃圾並回收空瓶」，既環保又安全！"
        );
      } else {
        handleStepWrong(
          "步驟順序不對喔！請想一想：如果先倒藥水進空袋子再放吸水物會怎麼樣？記得「放 → 倒 → 封 → 丟」的順序！"
        );
      }
    });

    footer.appendChild(submitBtn);
    el.stageContainer.appendChild(footer);
  }

  // ---------- 過關 / 扣血處理 ----------
  function handleStepSuccess(messageHtml) {
    const { level, stepIndex, hp } = session;
    const isLastStep = stepIndex + 1 >= level.steps.length;

    if (!isLastStep) {
      openModal({
        icon: "✅",
        title: "任務完成！",
        body: messageHtml,
        actions: [
          {
            label: "繼續下一小關 ➡️",
            cls: "btn-primary",
            onClick: () => {
              closeModal();
              session.stepIndex += 1;
              session.stepData = null;
              renderStep();
            }
          }
        ]
      });
    } else {
      // 關卡全部完成
      const prevBest = state.cleared[level.id] || 0;
      const unitWasUnlocked = isUnitUnlocked(level.unitId);
      state.cleared[level.id] = Math.max(prevBest, hp);
      saveState();
      const unitNowUnlocked = isUnitUnlocked(level.unitId);

      let extraNote = "";
      if (!unitWasUnlocked && unitNowUnlocked) {
        const unit = UNITS.find((u) => u.id === level.unitId);
        extraNote = `<br><br>📘 <strong>解鎖新知識卡！</strong>你已通過「${unit.title}」全部關卡，可到上方查看重點整理！`;
      }

      const nextLevel = LEVELS.find((l) => l.id === level.id + 1);
      const actions = [];
      if (nextLevel) {
        actions.push({
          label: `挑戰第 ${nextLevel.id} 關 ➡️`,
          cls: "btn-primary",
          onClick: () => {
            closeModal();
            startLevel(nextLevel.id);
          }
        });
      } else {
        actions.push({
          label: "🏆 領取小藥師結業證書",
          cls: "btn-primary",
          onClick: () => {
            closeModal();
            openCertificate();
          }
        });
      }
      actions.push({
        label: "🗺️ 回到關卡地圖",
        cls: "btn-secondary",
        onClick: () => {
          closeModal();
          renderMap();
          showScreen("map");
        }
      });

      openModal({
        icon: "🎉",
        title: `恭喜通過 ${level.title}！`,
        body: `${messageHtml}<br><br>本關保留愛心：<strong>${"❤️".repeat(hp)}</strong>（${hp}/3 顆）${extraNote}`,
        actions
      });
    }
  }

  function handleStepWrong(messageHtml) {
    session.hp -= 1;
    renderHearts();
    el.stageContainer.classList.remove("shake");
    void el.stageContainer.offsetWidth;
    el.stageContainer.classList.add("shake");

    if (session.hp <= 0) {
      openModal({
        icon: "💔",
        title: "健康愛心歸零・挑戰失敗！",
        body: `${messageHtml}<br><br>別灰心，把剛才的用藥觀念記起來，重新挑戰這關吧！`,
        actions: [
          {
            label: "🔄 重新挑戰本關",
            cls: "btn-primary",
            onClick: () => {
              closeModal();
              startLevel(session.level.id);
            }
          },
          {
            label: "🗺️ 回到關卡地圖",
            cls: "btn-secondary",
            onClick: () => {
              closeModal();
              renderMap();
              showScreen("map");
            }
          }
        ]
      });
    } else {
      openModal({
        icon: "⚠️",
        title: `小心陷阱！扣除 1 顆愛心（剩 ${session.hp} 顆）`,
        body: messageHtml,
        actions: [
          {
            label: "我知道了，再試一次",
            cls: "btn-primary",
            onClick: () => {
              closeModal();
              renderStep();
            }
          }
        ]
      });
    }
  }

  function openModal({ icon, title, body, actions }) {
    el.modalIcon.textContent = icon;
    el.modalTitle.textContent = title;
    el.modalBody.innerHTML = body;
    el.modalActions.innerHTML = "";
    actions.forEach((act) => {
      const btn = document.createElement("button");
      btn.className = act.cls;
      btn.textContent = act.label;
      btn.addEventListener("click", act.onClick);
      el.modalActions.appendChild(btn);
    });
    el.feedbackModal.classList.remove("hidden");
  }

  function closeModal() {
    el.feedbackModal.classList.add("hidden");
  }

  function openKnowledgeModal() {
    el.knowledgeList.innerHTML = "";
    UNITS.forEach((u) => {
      const unlocked = isUnitUnlocked(u.id) || state.freePlay;
      const div = document.createElement("div");
      div.className = `knowledge-item ${unlocked ? "" : "locked"}`;
      if (unlocked) {
        div.innerHTML = `
          <h4>${u.icon} ${u.title}</h4>
          <ul>${u.knowledge.map((k) => `<li>${k}</li>`).join("")}</ul>
        `;
      } else {
        div.innerHTML = `
          <h4>🔒 ${u.title}</h4>
          <p style="margin:0;font-size:0.85rem;color:#64748b;">通過此單元的全部 2 道關卡即可解鎖重點知識卡！</p>
        `;
      }
      el.knowledgeList.appendChild(div);
    });
    el.knowledgeModal.classList.remove("hidden");
  }

  function openCertificate() {
    const name = (state.playerName || "").trim() || "健康小藥師";
    const clearedCount = Object.keys(state.cleared).length;
    const totalStars = Object.values(state.cleared).reduce((a, b) => a + b, 0);
    const today = new Date();
    const dateStr = `${today.getFullYear()} 年 ${today.getMonth() + 1} 月 ${today.getDate()} 日`;

    el.certName.textContent = name;
    el.certLevels.textContent = `${clearedCount} / ${LEVELS.length} 關`;
    el.certStars.textContent = `${totalStars} / ${LEVELS.length * 3} 顆`;
    el.certDate.textContent = dateStr;
    showScreen("cert");
  }

  function confirmResetProgress() {
    openModal({
      icon: "🔄",
      title: "確定要重新挑戰嗎？",
      body: "這將會清除目前所有的<strong>過關進度、愛心紀錄、已解鎖知識卡與守護員稱號</strong>，並從第 1 關重新開始。",
      actions: [
        {
          label: "確定清除並重新開始",
          cls: "btn-danger",
          onClick: () => {
            try {
              localStorage.removeItem(STORAGE_KEY);
            } catch (_) {}
            state.playerName = "";
            state.cleared = {};
            el.playerName.value = "";
            session = null;
            closeModal();
            renderMap();
            showScreen("map");
          }
        },
        {
          label: "取消",
          cls: "btn-secondary",
          onClick: closeModal
        }
      ]
    });
  }

  // 事件綁定
  el.playerName.addEventListener("input", (e) => {
    state.playerName = e.target.value;
    saveState();
  });

  el.btnHome.addEventListener("click", () => {
    renderMap();
    showScreen("map");
  });

  el.btnStartNext.addEventListener("click", () => {
    const clearedCount = Object.keys(state.cleared).length;
    if (clearedCount === LEVELS.length) {
      openCertificate();
    } else {
      startLevel(getNextPlayableLevelId());
    }
  });

  el.toggleFreePlay.addEventListener("change", (e) => {
    state.freePlay = e.target.checked;
    renderMap();
  });

  el.btnKnowledge.addEventListener("click", openKnowledgeModal);
  el.btnResetProgress.addEventListener("click", confirmResetProgress);
  el.btnCloseKnowledge.addEventListener("click", () =>
    el.knowledgeModal.classList.add("hidden")
  );
  el.knowledgeModal.addEventListener("click", (e) => {
    if (e.target === el.knowledgeModal) {
      el.knowledgeModal.classList.add("hidden");
    }
  });

  el.btnOpenCert.addEventListener("click", openCertificate);
  el.btnPrintCert.addEventListener("click", () => window.print());
  el.btnCertBack.addEventListener("click", () => {
    renderMap();
    showScreen("map");
  });
  el.btnCertReset.addEventListener("click", confirmResetProgress);

  // 初始化
  loadState();
  renderMap();
})();
