// =============================================================================
// Picinview Photolife — 作品與圖片資料庫
// =============================================================================
// 使用說明：
// 1. 新增「單張作品」：
//    { src: "圖片網址", title: "作品名稱", description: "文字說明（可省略）" }
//    若不需要標題與說明，也可以直接放純字串 "圖片網址"。
// 2. 新增「多張組圖 (stack)」：
//    { type: 'stack', title: '組圖名稱', description: '文字說明（可省略）', images: ["網址1", "網址2"] }
// 3. 若想為特定作品自訂網址名稱，可在物件內加上 slug: "custom-url-name"。
// =============================================================================

export const BACKGROUND_IMAGES = [
    "https://lh3.googleusercontent.com/d/1-UvOc5AvCWzrAIxqSisJ51LYkHj7HoVR=w1000",
    "https://lh3.googleusercontent.com/d/1x_Hhx_4uE1E7WUfCCHXzUXKuV3re6TVm=w1000",
    "https://lh3.googleusercontent.com/d/1ZXW6sCMj-hf3UU8gnYGFMNTIVBuMrF49=w1000",
    "https://lh3.googleusercontent.com/d/1mM6UXA6h8ZsgdQx1SXtGc7Hx03_t9nGs=w1000",
    "https://lh3.googleusercontent.com/d/1UbX_JDP4lfLfFMRtPdPaG75TEsyXnnX9=w1000",
    "https://lh3.googleusercontent.com/d/1xkUyRhAjcqKeHinO087Z_-zny0b9jrOA=w1000",
    "https://lh3.googleusercontent.com/d/1H2ZaDAxYoj0owaoP0LNPKW-HqToaKx7W=w1000",
    "https://lh3.googleusercontent.com/d/1_S_N-Y8KkOErSy9ejpEuhRcuQxA4Op_K=w1000",
    "https://lh3.googleusercontent.com/d/1lN6nzJ45A2TcAshEyDW2UtSRTNBwRq0A=w1000",
    "https://lh3.googleusercontent.com/d/15yjw7MIFzxhwlCEUejaCtlExjXtHv9xF=w1000",
    "https://lh3.googleusercontent.com/d/18IZ4rEeHcng167Xb6g9CtHO7tfj6RPfn=w1000",
    "https://lh3.googleusercontent.com/d/1jaUdZnL8ZEjaRy9CKSUnEK4-AeJwK_HV=w1000",
    "https://lh3.googleusercontent.com/d/12SrZqY9HYQMefoLI0dau9T8QS8jJlb_4=w1000",
    "https://lh3.googleusercontent.com/d/1kDpZBok6W1sCTQKKv40VQyLiPWnqmtWd=w1000"
];

export const CATEGORY_GALLERIES = {
    'Landscape': [
        {
            src: "https://lh3.googleusercontent.com/d/1ObUaqBNzDlns8Qy-OuXjDCooI_8oNwZy=w1000",
            title: "大濛",
            description: "大自然送給天文社幹部訓練最完美的句點。\n.\n自從愛上星空攝影，開始背上裝備上山，就鮮少看見天空在夜裡敞開，總羞澀的用雲朵遮著臉。\n.\n一張茫茫雲海，反而成為這趟旅程最令我最難忘的作品。"
        },
        {
            src: "https://lh3.googleusercontent.com/d/12SrZqY9HYQMefoLI0dau9T8QS8jJlb_4=w1000",
            title: "雲 hûn",
            description: "我們都正在嘗試找到生命中的太陽。"
        },
        {
            type: 'stack',
            title: '交大落雨松 - 1',
            description: '大家都是兩個人一台相機，只有我是一個人兩台相機。\n好期待 Glod 200 配上落羽松洗出來的色調。',
            images: [
                "https://lh3.googleusercontent.com/d/1OYiM4_L4HSUoBq5bYtWslybDY4kenVK5=w1000",
                "https://lh3.googleusercontent.com/d/1jaUdZnL8ZEjaRy9CKSUnEK4-AeJwK_HV=w1000"
            ]
        },
        {
            type: 'stack',
            title: '交大落雨松 - 2',
            description: '今天騎去園區的路上，感覺我們就像一群被圈牧著的羊群。',
            images: [
                "https://lh3.googleusercontent.com/d/1dQURBmt8f97tHGXgTU9jat4iuAS99R7e=w1000",
                "https://lh3.googleusercontent.com/d/1RDMTWaT6s8r5wWmRZylcaVyLJhJpJ5jU=w1000"
            ]
        },
        {
            type: 'stack',
            title: '象山百萬夜景',
            description: '有些悶熱的天氣，讓上山的過程變得更加狼狽。\n\n但我相信我還會再來一次。',
            images: [
                "https://lh3.googleusercontent.com/d/1UEBfi8q2FSnwNqVQDzB93NoklEzgx9qp=w1000",
                "https://lh3.googleusercontent.com/d/1NHX0Krd3DDxU9kTXZ0_F2ie9FR2eeKjs=w1000"
            ]
        },
        {
            type: 'stack',
            title: '假日之森 - 1',
            description: '我們能短暫的笑得像個奇蹟。\n— 鄭宜農《金黃色的》',
            images: [
                "https://lh3.googleusercontent.com/d/19I-k-86b_5kJaLK0Hw39tDUkQRyiEiCu=w1000",
                "https://lh3.googleusercontent.com/d/1zK5EdHZD4mU7NLwtygpWFKgHfEKMySkj=w1000"
            ]
        },
        {
            type: 'stack',
            title: '假日之森 - 2',
            description: '：你會愛我多久啊？\n：很老土誒！',
            images: [
                "https://lh3.googleusercontent.com/d/1avNaUTQtjEw35W-889CU9sVLXSSvc4Zj=w1000",
                "https://lh3.googleusercontent.com/d/1hJHmBpus0Px-6bdcQ1hX72_DP6ZPd_ds=w1000"
            ]
        },
        {
            type: 'stack',
            title: 'NIAGARA - 1',
            description: '這天來到的是 Niagara Falls，這趟美國之行彷彿是一場場與方向盤對話的漫長放逐。\n\n從克里夫蘭到尼加拉瀑布，又是來回就要 8 個小時的旅途。\n不過在回程路上，我們順道推開了酒莊的門，也紀錄下一些夕陽下駛過的列車。\n\n漫長的奔波雖然稱不上輕鬆，但當穿梭在荒蕪人煙的鄉村小路，旅程卻感覺格外愜意。',
            images: [
                "https://lh3.googleusercontent.com/d/1tpR57Y5h_XsSn-RqXI4odPxQ6CaKg0Nh=w1000",
                "https://lh3.googleusercontent.com/d/1M9xQPihs2By0nNi-uqDQ8yZlwX7fVK1I=w1000",
                "https://lh3.googleusercontent.com/d/1ukXkwTbh0-mArllpzE5YVC9YGFdEPW23=w1000",
                "https://lh3.googleusercontent.com/d/1J8Y6GPxTmcgukWOlR6_Hy9zyUb1LRsYq=w1000"
            ]
        },
        {
            type: 'stack',
            title: 'NIAGARA - 2',
            description: 'Johnson Estate Winery 的冰酒真的超級好喝！',
            images: [
                "https://lh3.googleusercontent.com/d/1aWwrmK_jCEQckvZFZtg40_629Wkwf-y0=w1000",
                "https://lh3.googleusercontent.com/d/1hzhtZfB_56F9laSxQplbZBdGcbx7NzOE=w1000",
                "https://lh3.googleusercontent.com/d/1sVb8bLQAZpntj30HWnXMUPLwNP8dn3i_=w1000"
            ]
        },
        {
            type: 'stack',
            title: 'NIAGARA - 3',
            description: '當你專注地看著你的收穫的時候，連你的匱乏都會獲得。\n相反，當你關注於你匱乏的時候，連你的獲得都會失去。\n— 蘇予昕《博音》',
            images: [
                "https://lh3.googleusercontent.com/d/1et4hhaYpFLl_h_5e0s8aQHQd0OoUDNkx=w1000"
            ]
        },
        {
            type: 'stack',
            title: '楓',
            description: '離開他不等於你的世界會崩潰，轉個彎你還能飛。\n— 梁靜茹《別再為他流淚》',
            images: [
                "https://lh3.googleusercontent.com/d/1DlIV4fIyh6ZKXwAqgcjL0fAJKne-JDFT=w1000"
            ]
        },
        "https://lh3.googleusercontent.com/d/1lN6nzJ45A2TcAshEyDW2UtSRTNBwRq0A=w1000"
    ],

    'Street Snap': [
        {
            type: 'stack',
            title: '散策，神農街。',
            description: '夜晚的神農街，褪去了白日的喧囂，在昏黃的燈光與古樸的巷弄間，每一處轉角都藏著靜謐的驚喜。',
            images: [
                "https://lh3.googleusercontent.com/d/1nNJKUtjvruXaCRoju87sfgWwGdIxWqou=w1000",
                "https://lh3.googleusercontent.com/d/1PleNEAVOetven-br00Noo7BVHwutAc51=w1000",
                "https://lh3.googleusercontent.com/d/1RGkS2Zn3ftrp52WBwQDz8cQRvF84lrLE=w1000",
                "https://lh3.googleusercontent.com/d/1E8xOmzD_oLeVM_eijl2DqqDpArngU9BJ=w1000",
                "https://lh3.googleusercontent.com/d/1EGd9bKZWXOLH38riW_YJT5VdKqhCIFNC=w1000",
                "https://lh3.googleusercontent.com/d/1WHN3g5T6e-bjdToipudhrOKS4Tj47pvU=w1000",
                "https://lh3.googleusercontent.com/d/1fZoQVEU-o_B38XyZerqZJsYB2ed4rMVH=w1000",
                "https://lh3.googleusercontent.com/d/1zgZEpj8WLMKkQg2znG-D4gw4kIdN3pAE=w1000"
            ]
        },
        {
            type: 'stack',
            title: '仁川，冬日。',
            images: [
                "https://lh3.googleusercontent.com/d/1vVQmbTzieUmUULsJjRnFd4kQUY7pVOJP=w1000",
                "https://lh3.googleusercontent.com/d/1pEm3VX_HKxeeBVQNdLA8c2-2p-_HN29m=w1000"
            ]
        },
        {
            type: 'stack',
            title: '未歸之途',
            description: '「回來再決定吧。」\n我們是這麼說好的。\n.\n這是一場不能結束的旅程，對當時的我來說。\n我知道我們會用四天的伴遊，結束十年的陪伴。\n\n「原來那天的天空是如此清澈。」我看著照片這麼想著。\n.\n你，還好嗎？',
            images: [
                "https://lh3.googleusercontent.com/d/1mM6UXA6h8ZsgdQx1SXtGc7Hx03_t9nGs=w1000",
                "https://lh3.googleusercontent.com/d/1fBcqt6ft5KTqmB-5dpX8Ulc-FzDhINpS=w1000",
                "https://lh3.googleusercontent.com/d/1inE2l03kjWJH5eBNXKOYMDRbzlv4_y8w=w1000",
                "https://lh3.googleusercontent.com/d/1-SBT-EIGJ79NYSFosJfQ33ehAiWfWbm2=w1000"
            ]
        },
        {
            type: 'stack',
            title: '初見淡江 - 1',
            description: '時間追逐我於人流之中，即便騎著電輔 YouBike 也很難稱得上愜意。\n\n結語：淡水人很多，下次拍夕陽我會提早出門。',
            images: [
                "https://lh3.googleusercontent.com/d/1l2zKpx5j2roC6Bhaz5MiXcFEtWqDoUns=w1000",
                "https://lh3.googleusercontent.com/d/1QipgqlDdKGxjETzBMu--y5eeeVG2yaYF=w1000",
                "https://lh3.googleusercontent.com/d/1j4u-o7uQBAGW4QmAtC1-SpvKZbjnIvPV=w1000"
            ]
        },
        {
            type: 'stack',
            title: '初見淡江 - 2',
            description: '我喜歡在路邊尋找合適的相框。\n\n向 Zaha Hadid 致敬，願妳在彼端繼續勾勒未完的線條。',
            images: [
                "https://lh3.googleusercontent.com/d/1PreqfQ4X-CgrMzaUIc5wxMTiV024Vl5k=w1000",
                "https://lh3.googleusercontent.com/d/1DThjeoLXY6UdTVr7wfnEi8XTrWw6JMQm=w1000",
                "https://lh3.googleusercontent.com/d/1H0buwjLSAYbHAJEicsx9c_WLbJwZlzre=w1000"
            ]
        },
        {
            src: "https://lh3.googleusercontent.com/d/1C_kOu08oRc5rigiw8SbkBjhrkEkKk5uA=w1000",
            title: "牢籠",
            description: "會不會不管站在哪一邊，我們永遠都是被困在現實的囚徒。"
        },
        {
            type: 'stack',
            title: '天未亮',
            description: '那一天，我失去的自己的避風港。',
            images: [
                "https://lh3.googleusercontent.com/d/15fJ2ojKB1f-VN_XNm16NTeupSpM9bi7j=w1000",
                "https://lh3.googleusercontent.com/d/1ADR0USmRJgdjrXWwjuJbscpklBw7AGEp=w1000"
            ]
        },
        {
            src: "https://lh3.googleusercontent.com/d/1kDpZBok6W1sCTQKKv40VQyLiPWnqmtWd=w1000",
            title: "薄紗",
            description: "玻璃的另一側是將近 0 度的空氣，剛繞過山脊的陽光，渲染了紗簾，看起來格外溫暖。\n\n然而，卻是身後空調的陣陣暖氣，讓一切變得真實。"
        },
        {
            src: "https://lh3.googleusercontent.com/d/18JGiksSMeBEPDBYhzp_1UiCgl7NIfYys=w1000",
            title: "望",
            description: "遙遙相望，卻始終沒辦法觸碰彼此。\n這是筆下淒美的故事，還是現實留存的溫柔。\n.\n我把我對摺，也輕輕把你對摺。\n今生是你借我的，來生是我答應你的。\n越記得，越不捨，我不懂的，愛得恨得痛得心如刀割，痛過就懂了。\n— 任賢齊《對摺》"
        },
        {
            type: 'stack',
            title: '我要當老師',
            description: '晚上的新竹孔廟沒有太多人，意外的好拍。',
            images: [
                "https://lh3.googleusercontent.com/d/1KSAgpp-xf_6BrQy6vShyCkIbP4BqPRXe=w1000",
                "https://lh3.googleusercontent.com/d/1jSfuxdd1jsExvPkr0RL7eDALOQIsOiV-=w1000",
                "https://lh3.googleusercontent.com/d/1JueAuQwfXFUrxDVqBZ-26eRC6cdEnGDb=w1000",
                "https://lh3.googleusercontent.com/d/1mqoOkG2_LPtBwKlf5zX2fT3Kgfonlm-k=w1000",
                "https://lh3.googleusercontent.com/d/1WiHpyKaWDuujuOwEjDPLtnExpNpGsoER=w1000"
            ]
        }
    ],

    'Anima': [
        "https://lh3.googleusercontent.com/d/1x_Hhx_4uE1E7WUfCCHXzUXKuV3re6TVm=w1000",
        "https://lh3.googleusercontent.com/d/1xkUyRhAjcqKeHinO087Z_-zny0b9jrOA=w1000",
        "https://lh3.googleusercontent.com/d/1a0xUILsyaIwpaidraaFUoPOSQWvqMkYI=w1000",
        {
            type: 'stack',
            title: 'Mooooood',
            description: '寫論文的心理狀態 be like',
            images: [
                "https://lh3.googleusercontent.com/d/1hTHSw9zyMY9L9yj-UpT8Mrxx3XSTb0ik=w1000",
                "https://lh3.googleusercontent.com/d/1s-ecSb6QSl5kJV9PLYO28WiGWIxkaHbX=w1000"
            ]
        }
    ],

    'Game Day': [
        {
            type: 'stack',
            title: '亞太首戰',
            description: '比起大巨蛋開幕時的悸動，亞太對臺南人的我來說，似乎又多摻雜了一些無法描繪的情感。\n.\n跟著爸爸走到臺南球場外的售票處買票，這是屬於我小時候的記憶。\n那時候內野是空蕩蕩的，連熱區都坐不滿。就算是季後賽，也不一定能塞滿 12000 人。\n\n五妃廟、綠豆湯、杏仁豆腐冰，是屬於臺南球場的回憶。\n六月雪與星級廁所，亦是對臺南球場的印象。\n\n不過不管是怎麼樣的臺南球場，他都承載著好多人的故事，寫下過許多意義非凡的紀錄與榮耀。\n只是他老了，也到了說再見的那一天。\n.\n真的很期待這座球場，未來能帶給我多少不一樣的感動。',
            images: [
                "https://lh3.googleusercontent.com/d/173VPLALRG39N_MPSbrMp_3c3Le0Js-9F=w1000",
                "https://lh3.googleusercontent.com/d/14KIY6e4pTm8COgbDxs4uHL_zFJ1XTNnP=w1000",
                "https://lh3.googleusercontent.com/d/1xzYnrSZdUM6oJdv9fOtCMGEWE-P2McmT=w1000",
                "https://lh3.googleusercontent.com/d/1l7h8r8LMfUHb379qrctQkuLAi4UiQ3s_=w1000"
            ]
        },
        {
            src: "https://lh3.googleusercontent.com/d/1_S_N-Y8KkOErSy9ejpEuhRcuQxA4Op_K=w1000",
            title: "青 春訓"
        },
        "https://lh3.googleusercontent.com/d/1VHFXEifmaMLF_moUvKkwXKDj8rhFi0B2=w1000",
        {
            type: 'stack',
            title: 'The Light × 姸爾濟斯',
            description: '<a href="https://www.instagram.com/yennn_1530/" target="_blank" rel="noopener noreferrer" style="color: white; text-decoration: underline;">姸蓁 @yennn_1530</a>',
            images: [
                "https://lh3.googleusercontent.com/d/1V3ioEuH9mWZGIfOp8ujZAWEEB4jyTs0H=w1000",
                "https://lh3.googleusercontent.com/d/12PZjuOiI5Vm12cteddiWPheQYwbf0Z4p=w1000",
                "https://lh3.googleusercontent.com/d/1AB15jKaklCKxl8eWgUIMdBFwuqoZcVXL=w1000",
                "https://lh3.googleusercontent.com/d/1ea_ohUe6n6NuRylLGSnuJfNVW7CH3AB2=w1000"
            ]
        },
        {
            type: 'stack',
            title: '午後澄清',
            description: '澄清湖的寧靜感，與一點溫柔的陽光。',
            images: [
                "https://lh3.googleusercontent.com/d/1Xs0cZ4hpmPzokpYtEjpa6Z9YvM0pcT7_=w1000",
                "https://lh3.googleusercontent.com/d/1yXyPzTxWu_7luglU_PErcLC8lHWiOqPw=w1000",
                "https://lh3.googleusercontent.com/d/1_ALNO4zr04qOFAYF3QBjaBexlbDoaMzy=w1000",
                "https://lh3.googleusercontent.com/d/1j8jNmwUMzsHl6SLgWkE1doOwdINtrL56=w1000",
                "https://lh3.googleusercontent.com/d/1H3Al1qUJdSVV47xEcCFskA5EzS6QQXJb=w1000",
                "https://lh3.googleusercontent.com/d/1j9y4OgORMiffi7RREx3sZK76PrKlkMTi=w1000"
            ]
        }
    ],

    'Foodie': [
        {
            src: "https://lh3.googleusercontent.com/d/1iTe9h4yeYO3HypFt7zY10wZ-F0mASy80=w1000",
            title: "鹽 & 冰"
        },
        {
            type: 'stack',
            title: 'KOEMON',
            description: '姍姍來遲的清醒，成了午後最美的伏筆。漫步於陌生的巷弄，才發現藏在日常邊界外的咖啡香。',
            images: [
                "https://lh3.googleusercontent.com/d/1b03byC9xO9x3CnkX3GAzmH9VCqGWw4Ua=w1000",
                "https://lh3.googleusercontent.com/d/1vlXJpZuk-UBM5Kw2OkEnzzkMZXJ6ElAS=w1000",
                "https://lh3.googleusercontent.com/d/1Y6qlIsChop1F99l9teC4urRUP2czcZ2K=w1000"
            ]
        },
        {
            src: "https://lh3.googleusercontent.com/d/180OHVyQ0dFzlimEHPIJmY6Cha5xHGqLr=w1000",
            title: "鼎富發"
        },
        {
            type: 'stack',
            title: 'DOCAT',
            description: 'coffee & thesis',
            images: [
                "https://lh3.googleusercontent.com/d/1R1_3VHNqXvd4xuKIJSapHnLruthkpxRB=w1000",
                "https://lh3.googleusercontent.com/d/1r10GXw0DkbXbtuuVSd4nPADJRv2aMkpR=w1000"
            ]
        }
    ],

    'Film Documentary': [
        {
            src: "https://lh3.googleusercontent.com/d/18IZ4rEeHcng167Xb6g9CtHO7tfj6RPfn=w1000",
            title: "儲藏室",
            description: "拍底片，對我來說到底是什麼。\n千禧年出生的我，雖然小時候還看過磁片，但擁有的第一台手機，已經只剩下一片玻璃螢幕。\n\n在數位的時代下長大，快門很長一段時間對我來說，是保險，是紀錄。\n然而，卻不一定有故事。\n\n是底片讓每次快門，在我心中重新有了重量。"
        },
        {
            src: "https://lh3.googleusercontent.com/d/1qco-mbhc-gY7tK0sqawGPn5gSHenSZUg=w1000",
            title: "Your friends Steve's'",
            description: "雖然到頭來，終究是因為底片的成本，讓我們更珍惜每一下快門。\n\n不過那又何妨，重新開始珍惜每一個畫面就足夠了。\n.\n每次按下快門前，更認真思考這張照片所呈現的樣子，如何寫下心中的故事。\n或許不一定是什麼扣人心弦、氣勢磅礴的大作，也可以是一篇寫下自己當下心情的田園小品。\n\n只要最後有人能夠收到照片背後的故事，\n即便聽起來像是另一個故事，即便那個人只有自己，也沒關係，這張底片就會超過標籤賦予它的價值。"
        },
        {
            src: "https://lh3.googleusercontent.com/d/1ZXW6sCMj-hf3UU8gnYGFMNTIVBuMrF49=w1000",
            title: "関西空港駅"
        },
        {
            type: 'stack',
            title: '罐裝愛情',
            description: '露天神社的販賣機裡，應該沒有販售罐裝愛情。\n.\n在街頭亂晃或許是個幌子，因為我買了幾卷幫忙代購的底片後，就往反方向走去 20 分鐘外的露天神社。\n神社靜靜佇立在大阪巷弄間，聽說這裡是著名的戀愛神社。前幾天才因為想著最後一天的露天神社，才在清水寺買了愛情以外的御守，總不能為了買衣服而把期望留在日本。\n.\n然而到現在，我都還沒找到與自己和解的方法。',
            images: [
                "https://lh3.googleusercontent.com/d/19RrmqLAYqWNunSvXSl8TSLJJGnoOEw8c=w1000",
                "https://lh3.googleusercontent.com/d/10LYLtLBvNzSO3fyPddAM6oWkdg_8GKMd=w1000"
            ]
        },
        {
            src: "https://lh3.googleusercontent.com/d/1Gu0kL62o7lqb_JjmMqSAMngBQvjLJf0a=w1000",
            title: "鍋貼 30",
            description: "其實在拍下這些照片的時候，還沒特別注意到台灣感性這個議題，只能算是略有耳聞吧。其實就只是喜歡，所以把這個畫面拍下來。\n.\n比起日本的街道，要把這種帶有點懷舊生活感的巷弄拍的好看，真的好難好難。但底片洗出來看到一些不錯的照片，好像突然有點理解為什麼會吹起台灣感性了。"
        },
        {
            src: "https://lh3.googleusercontent.com/d/1kZ2u1nCO5RtFgUnpQK3QFRiG-1pJaOHY=w1000",
            title: "Gold 200",
            description: "我很喜歡 Gold 200 的顏色，他總是能把我瞳孔裡冷冷的世界，變得溫暖一點。"
        },
        {
            type: 'stack',
            title: '永樂市場',
            description: '一些屬於永樂市場的記憶。',
            images: [
                "https://lh3.googleusercontent.com/d/1tHDC0-Z5njEGBkqDgbS6NYaZxekYntJd=w1000",
                "https://lh3.googleusercontent.com/d/1G72sFGh6maIwsqbldvyh_ErjOjlFNMpu=w1000"
            ]
        }
    ]
};

export const CATEGORY_MAPPING = {
    'Landscape': '01',
    'Street Snap': '02',
    'Anima': '03',
    'Game Day': '04',
    'Foodie': '05',
    'Film Documentary': '06'
};

// 首頁六大分類封面設定（已從 =w10000 調整為 =w1600 以加快載入並避免原圖外流）
export const CATEGORY_COVERS = [
    {
        category: 'Landscape',
        label: 'Category 01',
        cover: 'https://lh3.googleusercontent.com/d/1ObUaqBNzDlns8Qy-OuXjDCooI_8oNwZy=w1600'
    },
    {
        category: 'Street Snap',
        label: 'Category 02',
        cover: 'https://lh3.googleusercontent.com/d/1fBcqt6ft5KTqmB-5dpX8Ulc-FzDhINpS=w1600'
    },
    {
        category: 'Anima',
        label: 'Category 03',
        cover: 'https://lh3.googleusercontent.com/d/1x_Hhx_4uE1E7WUfCCHXzUXKuV3re6TVm=w1600'
    },
    {
        category: 'Game Day',
        label: 'Category 04',
        cover: 'https://lh3.googleusercontent.com/d/1_S_N-Y8KkOErSy9ejpEuhRcuQxA4Op_K=w1600'
    },
    {
        category: 'Foodie',
        label: 'Category 05',
        cover: 'https://lh3.googleusercontent.com/d/1r10GXw0DkbXbtuuVSd4nPADJRv2aMkpR=w1600'
    },
    {
        category: 'Film Documentary',
        label: 'Category 06',
        cover: 'https://lh3.googleusercontent.com/d/1ZXW6sCMj-hf3UU8gnYGFMNTIVBuMrF49=w1600'
    }
];

// 如果某個資料夾想另外指定網址名稱，可在這裡設定。
// 沒有設定的 Category 就直接使用原本名稱。
export const CATEGORY_SLUGS = {
    // 'Game Day': 'baseball',
    // 'Film Documentary': 'film'
};
