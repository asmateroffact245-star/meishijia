/* 后厨 · 从零开始的美食家模拟器 · 引擎 */
(function(){
if(window.HouChu){window.HouChu.boot();return}
var IG={};function ig(k,c,list){list.split(' ').forEach(function(n){IG[n]=[k,c]})}
ig('oil','#f2c14e','食用油 猪油 黄油 橄榄油 一锅油 芝麻油 酥油 椰子油');
ig('aro','#efe6cf','蒜 姜 葱 大葱 洋葱 小葱 香茅 南姜 红葱头');
ig('hot','#d8352a','干辣椒 花椒 小米辣 泡椒 青红椒 辣椒 红椒粉 辣椒面');
ig('meat','#c8705e','猪肉 五花肉 排骨 里脊肉 猪肉丝 肉末 猪肉片 猪蹄 猪肘 肥肠 猪腰 猪肝 猪肚 牛排 牛腩 牛肉 羊肉 鸡肉 鸡翅 鸡腿 鸭肉 鹅肉 乳鸽 兔肉 驴肉 腊肉 腊肠 火腿 培根 香肠 和牛');
ig('sea','#f08a64','鳝鱼 鳗鱼 鲈鱼 鳜鱼 鲤鱼 鲫鱼 三文鱼 金枪鱼 鳕鱼 带鱼 鱼片 鱼头 鱼 虾仁 龙虾 虾 蟹 鲍鱼 海参 鱿鱼 墨鱼 章鱼 扇贝 生蚝 蛤蜊 螺肉 贝 海鲜 鱼子');
ig('egg','#f5d04a','鸡蛋 鸭蛋 咸蛋黄 皮蛋');
ig('veg','#59b25a','豆腐 腐竹 茄子 土豆 番茄 白菜 菠菜 芥兰 青菜 菜心 莲藕 竹笋 野生菌 香菇 蘑菇 木耳 豆角 四季豆 黄瓜 萝卜 南瓜 玉米 山药 芋头 红薯 苦瓜 冬瓜 丝瓜 韭菜 芹菜 花生 西兰花 生菜 卷心菜 豆芽 秋葵 鹰嘴豆 扁豆 黑豆 红豆 绿豆 青豆 豌豆 罗勒 香菜 柠檬叶 番茄块 牛油果 橄榄 松露');
ig('grain','#f3e7c0','米饭 大米 糯米 面条 意面 拉面 米线 米粉 河粉 粉丝 饺子皮 馄饨皮 发面 面粉 面团 米粉团 面饼 年糕 玉米饼 吐司 燕麦 粗麦 古斯米 藜麦 土豆泥');
ig('dairy','#fff4d8','芝士 牛奶 奶油 酸奶 椰浆 炼乳 马斯卡彭 冰淇淋');
ig('fruit','#ffb347','草莓 芒果 柠檬 青柠 椰子 苹果 香蕉 菠萝 葡萄 西瓜 百香果 桃子 樱桃 蓝莓 榴莲 芋泥 红枣 桂圆');
ig('sweet','#ffd9e6','白糖 冰糖 红糖 蜂蜜 巧克力 可可粉 抹茶粉 吉利丁 枫糖浆 桂花');
ig('liq','#8ec7ff','清水 高汤 冰块 料酒 黄酒 红酒 白葡萄酒 清酒 朗姆酒 苏打水 咖啡 茶叶 椰子水');
ig('salt','#e8e8e8','食盐 生抽 老抽 酱油 鱼露 味噌 蚝油 豆瓣酱 甜面酱 豆豉 黄豆酱 辣椒酱 韩式辣酱 番茄酱 咖喱 咖喱粉 姜黄 孜然 黑胡椒 白胡椒 椒盐 五香粉 八角 桂皮 香叶 百里香 迷迭香 红椒粉 莳萝 醋 老陈醋 香醋 米醋 意大利黑醋 味醂 芝麻酱 沙茶酱 XO酱 腐乳 虾酱 罗望子 柠檬汁 酸奶油 芥末 马沙拉 帕玛森');
ig('fin','#8fd16b','葱花 香菜末 芝麻 淀粉 香油 辣椒油 薄荷 欧芹');
var EMO={oil:'🫗',aro:'🧄',hot:'🌶',meat:'🥩',sea:'🐟',egg:'🥚',veg:'🥬',grain:'🍚',dairy:'🧀',fruit:'🍋',sweet:'🍬',liq:'💧',salt:'🧂',fin:'🌿'};
/* 名字里的主料 */
var MAINS=[['回锅','五花肉'],['小炒肉','五花肉'],['红烧肉','五花肉'],['东坡','五花肉'],['扣肉','五花肉'],['麻婆','肉末'],['小笼','肉末'],['汤包','肉末'],['生煎','肉末'],['锅贴','肉末'],['蚂蚁上树','肉末'],['五花','五花肉'],['排骨','排骨'],['里脊','里脊肉'],['肉丝','猪肉丝'],['肉末','肉末'],['肉片','猪肉片'],['猪蹄','猪蹄'],['肘','猪肘'],['肥肠','肥肠'],['腰花','猪腰'],['猪肝','猪肝'],['肚','猪肚'],['和牛','和牛'],['牛排','牛排'],['牛腩','牛腩'],['牛','牛肉'],['羊','羊肉'],['鸡蛋','鸡蛋'],['鸭蛋','鸭蛋'],['皮蛋','皮蛋'],['咸蛋','咸蛋黄'],['蛋','鸡蛋'],['鸡翅','鸡翅'],['鸡腿','鸡腿'],['鸡','鸡肉'],['鸭','鸭肉'],['鹅','鹅肉'],['鸽','乳鸽'],['兔','兔肉'],['驴','驴肉'],['腊肉','腊肉'],['腊肠','腊肠'],['腊味','腊肠'],['火腿','火腿'],['培根','培根'],['香肠','香肠'],['鳝','鳝鱼'],['鳗','鳗鱼'],['鲈','鲈鱼'],['鳜','鳜鱼'],['鲤','鲤鱼'],['鲫','鲫鱼'],['三文','三文鱼'],['金枪','金枪鱼'],['鳕','鳕鱼'],['带鱼','带鱼'],['鱼片','鱼片'],['鱼头','鱼头'],['鱼子','鱼子'],['鱼','鱼'],['虾仁','虾仁'],['龙虾','龙虾'],['虾','虾'],['蟹','蟹'],['鲍','鲍鱼'],['海参','海参'],['鱿','鱿鱼'],['墨鱼','墨鱼'],['章鱼','章鱼'],['扇贝','扇贝'],['蚝','生蚝'],['花甲','蛤蜊'],['蛏','蛤蜊'],['蛤','蛤蜊'],['螺','螺肉'],['海鲜','海鲜'],['豆腐','豆腐'],['腐竹','腐竹'],['茄','茄子'],['土豆','土豆'],['薯','土豆'],['番茄','番茄'],['西红柿','番茄'],['白菜','白菜'],['菠菜','菠菜'],['芥兰','芥兰'],['菜心','菜心'],['青菜','青菜'],['藕','莲藕'],['笋','竹笋'],['菌','野生菌'],['菇','香菇'],['蘑','蘑菇'],['木耳','木耳'],['豆角','豆角'],['四季豆','四季豆'],['黄瓜','黄瓜'],['萝卜','萝卜'],['南瓜','南瓜'],['玉米','玉米'],['山药','山药'],['芋','芋头'],['红薯','红薯'],['苦瓜','苦瓜'],['冬瓜','冬瓜'],['丝瓜','丝瓜'],['韭','韭菜'],['芹','芹菜'],['花生','花生'],['西兰花','西兰花'],['豆芽','豆芽'],['鹰嘴豆','鹰嘴豆'],['红豆','红豆'],['绿豆','绿豆'],['松露','松露'],['牛油果','牛油果'],['肉','猪肉']];
var STAPLE=[['米线','米线'],['米粉','米粉'],['河粉','河粉'],['粿条','河粉'],['粉丝','粉丝'],['意面','意面'],['意大利面','意面'],['通心粉','意面'],['拉面','拉面'],['乌冬','面条'],['面','面条'],['炒饭','米饭'],['盖饭','米饭'],['丼','米饭'],['饭','米饭'],['粥','大米'],['寿司','米饭'],['饺','饺子皮'],['馄饨','馄饨皮'],['云吞','馄饨皮'],['抄手','馄饨皮'],['包','发面'],['馒头','发面'],['烧卖','饺子皮'],['饼','面粉'],['糕','米粉团'],['馍','面饼'],['年糕','年糕'],['披萨','面团'],['比萨','面团'],['面包','面粉'],['吐司','吐司'],['塔可','玉米饼'],['卷饼','玉米饼'],['挞','面粉'],['派','面粉'],['蛋糕','面粉'],['泡芙','面粉'],['可颂','面粉'],['饼干','面粉'],['燕麦','燕麦'],['古斯','古斯米'],['藜麦','藜麦'],['糯米','糯米'],['汤圆','糯米'],['粽','糯米']];
var SWEETW=[['巧克力','巧克力'],['可可','可可粉'],['抹茶','抹茶粉'],['草莓','草莓'],['芒果','芒果'],['柠檬','柠檬'],['青柠','青柠'],['椰','椰浆'],['苹果','苹果'],['香蕉','香蕉'],['菠萝','菠萝'],['葡萄','葡萄'],['西瓜','西瓜'],['百香果','百香果'],['桃','桃子'],['樱桃','樱桃'],['蓝莓','蓝莓'],['榴莲','榴莲'],['芋泥','芋泥'],['红枣','红枣'],['桂花','桂花'],['蜂蜜','蜂蜜'],['焦糖','白糖'],['芝士','芝士'],['奶酪','芝士'],['奶油','奶油'],['酸奶','酸奶'],['奶茶','牛奶'],['拿铁','牛奶'],['奶','牛奶'],['咖啡','咖啡'],['茶','茶叶'],['冰','冰块'],['朗姆','朗姆酒'],['莫吉托','朗姆酒'],['红酒','红酒'],['马斯卡彭','马斯卡彭'],['提拉米苏','马斯卡彭']];
/* 风味：菜系名里的字 → 香料和调味 */
var FLAV=[
 [/四川|成都|重庆|自贡|贵州|湖南|湘|彝/,'干辣椒 花椒','豆瓣酱 生抽','蒜 姜','食用油'],
 [/广|顺德|潮汕|客家|粤|香港|澳门|海南/,'','生抽 蚝油','姜 葱','食用油'],
 [/北京|天津|河北|山东|辽宁|吉林|黑龙江|东北|河南|山西|内蒙古/,'','酱油 醋','大葱 姜','食用油'],
 [/上海|江苏|浙江|安徽|江西|福建|台湾|湖北/,'','老抽 白糖 黄酒','葱 姜','食用油'],
 [/陕西|甘肃|青海|宁夏|新疆|西藏|中亚|阿富汗/,'辣椒面','孜然 食盐','洋葱','食用油'],
 [/云南|广西|少数民族/,'小米辣','食盐 醋','蒜 姜','食用油'],
 [/日本/,'','酱油 味醂 清酒','葱','食用油'],
 [/韩国|朝鲜/,'','韩式辣酱 酱油','蒜','香油'],
 [/泰国|越南|柬埔寨|老挝|缅甸|东南亚|菲律宾|马来|新加坡|印度尼西亚/,'小米辣','鱼露 青柠','香茅 蒜','椰子油'],
 [/印度|巴基斯坦|孟加拉|斯里兰卡|尼泊尔|不丹/,'','咖喱粉 姜黄 孜然','洋葱 姜 蒜','酥油'],
 [/伊朗|土耳其|黎凡特|中东|以色列|阿拉伯|高加索|北非/,'','孜然 柠檬汁 食盐','洋葱 蒜','橄榄油'],
 [/法国|比荷卢|马耳他/,'','食盐 黑胡椒 百里香 白葡萄酒','洋葱','黄油'],
 [/意大利/,'','食盐 帕玛森','蒜','橄榄油'],
 [/西班牙|葡萄牙|希腊|巴尔干/,'红椒粉','食盐 柠檬汁','蒜 洋葱','橄榄油'],
 [/英国|德国|奥地利|瑞士|北欧|中欧|东欧|加拿大|澳大利亚|北极/,'','食盐 黑胡椒','洋葱','黄油'],
 [/美国|夏威夷|西式早餐/,'','食盐 黑胡椒 番茄酱','洋葱','黄油'],
 [/墨西哥|中美洲|加勒比|南美|美洲/,'辣椒','青柠 孜然 食盐','洋葱 蒜','食用油'],
 [/非洲|东非|西非|印度洋/,'辣椒','食盐 姜黄','洋葱 姜','食用油'],
 [/.*/,'','食盐 生抽','葱 姜','食用油']];
/* 名字里的口味词 */
var TASTE=[['宫保','花生 干辣椒 花椒','生抽 醋 白糖'],['鱼香','泡椒','醋 白糖 生抽'],['糖醋','','白糖 醋 番茄酱'],['麻婆','花椒','豆瓣酱'],['红烧','','老抽 白糖 料酒'],['干锅','干辣椒','豆瓣酱'],['酸辣','干辣椒','醋'],['麻辣','花椒 干辣椒','豆瓣酱'],['咖喱','','咖喱'],['椒盐','','椒盐'],['黑椒','','黑胡椒'],['孜然','','孜然'],['蒜蓉','蒜',''],['葱','大葱',''],['姜','姜',''],['清蒸','葱 姜','生抽'],['白切','姜 葱','生抽'],['白灼','姜 葱','生抽'],['酱爆','','甜面酱'],['京酱','','甜面酱'],['豉','','豆豉'],['蚝油','','蚝油'],['沙茶','','沙茶酱'],['XO','','XO酱'],['腐乳','','腐乳'],['剁椒','小米辣',''],['泡椒','泡椒',''],['番茄','','番茄酱'],['芝士','',''],['味噌','','味噌'],['照烧','','酱油 味醂 白糖'],['泡菜','','韩式辣酱'],['冬阴','香茅 小米辣','鱼露 青柠'],['芥末','','芥末'],['卤','八角 桂皮','老抽 冰糖'],['五香','','五香粉'],['香辣','干辣椒',''],['黄焖','','老抽 黄豆酱'],['蒜香','蒜',''],['拍','蒜','醋 生抽'],['凉拌','蒜','醋 生抽 香油']];
/* 常见外国菜和不好从名字看出料的菜 */
var OV=[['寿司','bowl','米饭 三文鱼','米醋 白糖 酱油','芥末'],['刺身','bowl','三文鱼','酱油','芥末'],['天妇罗','fry','虾 面粉','食盐','天妇罗'],['提拉米苏','bowl','马斯卡彭 咖啡 鸡蛋','白糖 可可粉',''],['马卡龙','oven','面粉 鸡蛋','白糖',''],['可颂','oven','面粉 黄油','食盐 白糖',''],['泡芙','oven','面粉 鸡蛋 奶油','白糖',''],['舒芙蕾','oven','鸡蛋 牛奶','白糖',''],['布丁','steam','鸡蛋 牛奶','白糖',''],['塔可','pan','玉米饼 牛肉','孜然 青柠','香菜末'],['布里托','pan','玉米饼 牛肉 米饭','孜然 食盐',''],['海鲜饭','pan','大米 海鲜','红椒粉 食盐','柠檬'],['烩饭','pot','大米 蘑菇','帕玛森 食盐','黄油'],['千层面','oven','意面 牛肉 番茄','帕玛森 食盐',''],['汉堡','pan','牛肉 面包 生菜','食盐 黑胡椒 番茄酱',''],['热狗','pan','香肠 面包','番茄酱 芥末',''],['薯条','fry','土豆','食盐',''],['牛排','pan','牛排','食盐 黑胡椒','迷迭香'],['罗宋汤','pot','牛肉 番茄 卷心菜 土豆','食盐','酸奶油'],['洋葱汤','pot','洋葱 吐司 芝士','食盐 黑胡椒','白葡萄酒'],['红酒炖牛肉','pot','牛肉 红酒 蘑菇','食盐 黑胡椒','百里香'],['鹰嘴豆泥','bowl','鹰嘴豆','芝麻酱 柠檬汁 食盐','橄榄油'],['沙威玛','pan','鸡肉 面饼','孜然 酸奶','蒜'],['烤肉串','oven','羊肉','孜然 辣椒面 食盐',''],['古斯古斯','steam','古斯米 鹰嘴豆','孜然 食盐',''],['塔吉','pot','鸡肉 洋葱 橄榄','姜黄 孜然','柠檬'],['馕','oven','面粉','食盐',''],['抓饭','pot','大米 羊肉 胡萝卜','孜然 食盐',''],['叻沙','pot','米粉 虾 椰浆','咖喱 鱼露',''],['沙爹','oven','鸡肉','花生 姜黄 椰浆',''],['椰浆饭','pot','大米 椰浆','食盐','花生'],['海南鸡饭','pot','鸡肉 大米','食盐 生抽','姜'],['肉骨茶','pot','排骨','八角 桂皮 白胡椒','蒜'],['部队锅','pot','拉面 香肠 午餐肉','韩式辣酱','芝士'],['拌饭','bowl','米饭 牛肉 豆芽 鸡蛋','韩式辣酱 香油',''],['冷面','bowl','面条 牛肉 黄瓜','醋 白糖','冰块'],['寿喜烧','pot','和牛 豆腐 白菜','酱油 味醂 白糖','鸡蛋'],['关东煮','pot','萝卜 鸡蛋 年糕','酱油 味醂',''],['章鱼烧','pan','章鱼 面粉','酱油','葱花'],['大阪烧','pan','卷心菜 面粉 猪肉','酱油',''],['味噌汤','pot','豆腐 清水','味噌','葱花'],['亲子丼','pan','鸡肉 鸡蛋 米饭','酱油 味醂',''],['猪排','fry','里脊肉 面粉','食盐','卷心菜'],['乌冬','pot','面条','酱油 味醂',''],['河粉','pot','河粉 牛肉','鱼露 食盐','罗勒'],['春卷','fry','面饼 卷心菜 猪肉','食盐 生抽',''],['披萨','oven','面团 番茄 芝士','食盐','罗勒'],['比萨','oven','面团 番茄 芝士','食盐','罗勒'],['肉酱','pot','意面 牛肉 番茄','食盐 帕玛森',''],['卡邦尼','pan','意面 培根 鸡蛋','帕玛森 黑胡椒',''],['烤鸭','oven','鸭肉','麦芽糖 食盐','甜面酱'],['佛跳墙','pot','鲍鱼 海参 鱼子 火腿','黄酒 冰糖','高汤'],['开水白菜','pot','白菜 高汤','食盐',''],['蛋炒饭','wok','米饭 鸡蛋','食盐','葱花'],['火锅','pot','牛肉 白菜 豆腐','豆瓣酱 花椒','高汤'],['麻辣烫','pot','青菜 豆腐 牛肉','辣椒油 食盐','高汤'],['螺蛳粉','pot','米粉 螺肉 竹笋','辣椒油 食盐',''],['冬阴功','pot','虾 蘑菇','鱼露 青柠','香茅'],['绿咖喱','pot','鸡肉 椰浆 茄子','咖喱 鱼露','罗勒'],['马沙拉','pot','鸡肉 酸奶 番茄','马沙拉 姜黄','酥油'],['黄油鸡','pot','鸡肉 奶油 番茄','咖喱粉','黄油'],['烤饼','oven','面粉','食盐','酥油'],['奶茶','cup','茶叶 牛奶','白糖','冰块'],['拿铁','cup','咖啡 牛奶','白糖',''],['莫吉托','cup','朗姆酒 青柠 薄荷','白糖','苏打水'],['柠檬茶','cup','茶叶 柠檬','白糖','冰块'],['酸梅汤','pot','清水','冰糖','桂花']];
var MLABEL={wok:'爆炒',pan:'煎',fry:'油炸',oven:'烤',steam:'蒸',pot:'炖煮',bowl:'拌·生食',cup:'饮品'};
function has(n,w){return n.indexOf(w)>=0}
function method(n,cz,grp){
 if(/拌|拍黄瓜|凉|沙拉|刺身|生鱼|腌|泡菜|冷盘|塔塔|酸橘汁|醉|皮冻|凉粉|冰粉|果冻|奶昔|冰淇淋|雪糕|圣代/.test(n))return /冰淇淋|雪糕|圣代|奶昔/.test(n)?'cup':'bowl';
 if(cz==='饮品'||/茶$|咖啡|奶茶|拿铁|酒$|鸡尾|果汁|汽水|冰沙|可乐|豆浆|饮$|露$|特调|美式|摩卡|莫吉托|苏打|啤|烧酒|清酒/.test(n))return 'cup';
 if(/炸|酥|脆皮|天妇罗|锅包|油条|麻花|薯条|春卷|甜甜圈|开口笑|丸子$|排叉/.test(n))return 'fry';
 if(/烤|烧烤|串|焗|烘|披萨|比萨|面包|蛋糕|挞|派$|饼干|吐司|可颂|司康|马芬|烤鸭|叉烧|烧鹅|烧饼|馕|曲奇|布朗尼|泡芙|舒芙蕾|千层|戚风/.test(n)||cz==='面包·烘焙'||cz==='甜点·蛋糕')return 'oven';
 if(/蒸|包子|蒸饺|烧卖|虾饺|糕$|粉蒸|扣肉|馒头|花卷|肠粉|小笼|粽|布丁|窝头/.test(n))return 'steam';
 if(/煎|锅贴|生煎|牛排|煎饼|烙|鸡蛋饼|手抓饼|大阪烧|章鱼烧|可丽饼|松饼|汉堡/.test(n))return 'pan';
 if(/炖|煨|焖|卤|红烧|煲|砂锅|汤|羹|粥|煮|涮|火锅|锅$|佛跳墙|面$|粉$|米线|馄饨|水饺|饺子|抄手|云吞|汤圆|元宵|咖喱|冒菜|麻辣烫|乱炖|酱|扒|烩|浓汤/.test(n))return 'pot';
 if(/炒|爆|煸|熘|溜|宫保|鱼香|回锅|小炒|干锅|滑|拨|炝/.test(n))return 'wok';
 if(grp==='中国'||cz==='中式早餐')return 'wok';
 return 'pan';
}
function uniq(a){var o=[],s={};a.forEach(function(x){x=x&&x.trim();if(x&&!s[x]&&IG[x]){s[x]=1;o.push(x)}});return o}
function words(s){return s?s.split(' '):[]}
function hash(s){var h=7;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return Math.abs(h)}
function recipe(n,cz,grp){
 var ov=null;OV.forEach(function(o){if(!ov&&has(n,o[0]))ov=o});
 var m=ov?ov[1]:method(n,cz,grp);
 var f=FLAV.filter(function(x){return x[0].test(cz)})[0];
 var main=[],sea=[],aro=words(f[3]),hot=words(f[1]),fin=[],extra=[];
 if(ov){main=words(ov[2]);sea=words(ov[3]);extra=words(ov[4]);aro=[];hot=[]}
 else{
  var nn=n;MAINS.forEach(function(x){if(main.length<2&&has(nn,x[0])){if(x[0].length===1&&IG[x[1]]&&main.some(function(y){return IG[y]&&IG[y][0]===IG[x[1]][0]}))return;main.push(x[1]);nn=nn.split(x[0]).join('')}});
  var st=null;STAPLE.forEach(function(x){if(!st&&has(n,x[0]))st=x[1]});if(st)main.push(st);
  SWEETW.forEach(function(x){if(main.length<4&&has(n,x[0]))main.push(x[1])});
  sea=words(f[2]);
  TASTE.forEach(function(t){if(has(n,t[0])){hot=hot.concat(words(t[1]));sea=words(t[2]).concat(sea).slice(0,3)}});
 }
 if(m==='cup'||m==='bowl'&&/甜|奶|冰|果/.test(n)||/甜点|蛋糕|烘焙|甜品/.test(cz)){if(!main.length)main=m==='cup'?['茶叶']:['面粉','鸡蛋'];if(!ov)sea=['白糖'];aro=[];hot=[]}
 if(!main.length){var pool=['猪肉','鸡肉','牛肉','豆腐','青菜','鸡蛋','鱼','虾','土豆','香菇'];main=[pool[hash(n)%pool.length]]}
 var oil=words(f[4])[0]||'食用油';
 if(m==='fry')oil='一锅油';
 if((m==='pot'&&main.indexOf('高汤')<0)||m==='steam')extra.unshift('清水');
 if(m==='cup'||m==='bowl')oil='';
 if(m==='wok'&&grp==='中国')fin.push(/汤|羹/.test(n)?'淀粉':'葱花');
 var need=uniq([oil].concat(m==='cup'?[]:aro.slice(0,2),hot.slice(0,2),main,sea.slice(0,3)));
 if(m==='steam')need=uniq(['清水'].concat(need.filter(function(x){return IG[x][0]!=='oil'})));
 if(m==='pot')need=uniq((need.indexOf('高汤')>=0||main.indexOf('高汤')>=0?[]:['清水']).concat(need));
 var sweet=m==='cup'||/甜|蛋糕|烘焙|甜品|饮品/.test(cz)||/提拉米苏|布丁|冰淇淋|马卡龙|泡芙|舒芙蕾/.test(n);
 var bonus=uniq(fin.concat(extra).filter(function(x){return need.indexOf(x)<0})).slice(0,2);
 if(!bonus.length&&sweet){bonus=uniq(['薄荷','蜂蜜','草莓'].filter(function(x){return need.indexOf(x)<0})).slice(0,1)}
 if(!bonus.length){var bp={wok:['香油','干辣椒'],pan:['黑胡椒','黄油'],fry:['椒盐','柠檬'],oven:['蜂蜜','迷迭香'],steam:['葱花','香油'],pot:['香菜末','胡椒'],bowl:['香油','芝麻'],cup:['冰块','薄荷']}[m]||[];bonus=uniq(bp.filter(function(x){return need.indexOf(x)<0})).slice(0,1)}
 var all=Object.keys(IG),h=hash(n),dis=[];
 for(var i=0;dis.length<4&&i<60;i++){var c=all[(h+i*37)%all.length];if(need.indexOf(c)<0&&bonus.indexOf(c)<0&&dis.indexOf(c)<0&&IG[c][0]!=='oil')dis.push(c)}
 var tier=/鲍|海参|龙虾|和牛|松露|鱼翅|燕窝|鱼子|佛跳墙|满汉|开水白菜/.test(n)?4:/牛|羊|虾|蟹|鱼|鸭|鹅|鸽|排骨|蹄|肘|海鲜/.test(n)?3:/肉|鸡|蛋|腊|火腿/.test(n)?2:1;
 return {n:n,cz:cz,m:m,need:need,bonus:bonus,dis:dis,tier:tier};
}

/* ===== 后厨：炊具 ===== */
var VS={wok:{nm:'炒锅',cap:3,lo:175,hi:255,rate:5.5,lab:'锅气',hl:[25,140,205,248]},pan:{nm:'平底锅',cap:3,lo:150,hi:210,rate:3.4,lab:'香气',hl:[25,130,180,228]},fry:{nm:'油锅',cap:4,lo:160,hi:192,rate:4.6,lab:'酥脆',hl:[25,140,176,215]},oven:{nm:'烤箱',cap:4,lo:180,hi:232,rate:3,lab:'上色',hl:[25,150,205,252]},steam:{nm:'蒸笼',cap:6,lo:98,hi:112,rate:3.4,lab:'汤汽',hl:[25,96,105,108]},pot:{nm:'汤锅',cap:6,lo:88,hi:106,rate:2.6,lab:'汤量',hl:[25,94,103,115]},bowl:{nm:'凉菜台',cap:10,lo:0,hi:99,rate:0,lab:'拌匀',hl:[25,25,25,25]},cup:{nm:'吧台',cap:6,lo:0,hi:99,rate:0,lab:'拌匀',hl:[25,25,25,25]}};
var ACTS={wok:[['stir','🥄 锅铲翻炒','b'],['toss','🔥 颠勺','o']],pan:[['flip','🍳 翻面','b'],['stir','🥄 推一推','g']],fry:[['stir','🥢 翻动','b'],['drain','🧺 捞起控油','g']],oven:[['lid','🚪 关门／开门','b'],['flip','🔁 翻面刷油','g']],steam:[['lid','🫕 盖盖／揭盖','b']],pot:[['stir','🥄 搅一搅','b'],['lid','🫕 盖盖／揭盖','g']],bowl:[['mix','🥢 拌匀','b']],cup:[['mix','🍸 摇匀','b']]};
var HL=['关火','小火','中火','猛火'];
var HOT={wok:1,pan:1,fry:1,oven:1,steam:1,pot:1,bowl:0,cup:0};
/* 备菜工序 */
var PS={wash:['洗','搓洗干净，泥和农药残留都要洗掉',9],cut:['切','看准刀线，切得匀',5],scale:['刮鳞','从尾往头刮，鳞要刮干净',10],gut:['去内脏','开膛、掏内脏、撕黑膜，三步都要做',3],devein:['去虾线','开背挑虾线',6],beat:['打蛋','磕开、搅散，打到起泡',12],knead:['揉面','揉到光滑不粘手',10],wrap:['包','一个一个包好',8],mar:['腌','料酒、淀粉抓匀，腌够五分钟',0],soak:['吐沙','泡盐水吐沙，十分钟以上',0]};
function steps(n,k,m){
 if(k==='veg'){if(/豆腐|腐竹/.test(n))return['cut'];if(/花生|豆$/.test(n))return['wash'];return['wash','cut']}
 if(k==='fruit')return /柠檬|青柠|芒果|苹果|菠萝|西瓜|桃子|香蕉|榴莲/.test(n)?['wash','cut']:['wash'];
 if(k==='aro')return['cut'];
 if(k==='hot')return /干辣椒|花椒|辣椒面|红椒粉/.test(n)?[]:['cut'];
 if(k==='meat')return (m==='wok'||m==='fry'||m==='pan')&&!/腊|火腿|培根|香肠/.test(n)?['cut','mar']:['cut'];
 if(k==='sea'){if(/虾/.test(n))return['devein'];if(/蟹/.test(n))return['wash'];if(/蛤|贝|螺|蚝|扇贝/.test(n))return['soak','wash'];if(/鱿|墨鱼|章鱼/.test(n))return['wash','cut'];if(/鱼子|海参|鲍/.test(n))return['wash'];return m==='bowl'?['scale','gut','wash','cut']:['scale','gut','wash']}
 if(k==='egg')return /咸蛋|皮蛋/.test(n)?['cut']:['beat'];
 if(k==='grain'){if(/面粉|面团|发面/.test(n))return['knead'];if(/饺子皮|馄饨皮/.test(n))return['wrap'];return[]}
 return[];
}
var FLAW={wash:'没洗干净',cut:'切得乱七八糟',scale:'鳞没刮干净',gut:'内脏没收拾干净，有腥味',devein:'虾线没去',beat:'蛋没打散',knead:'面没揉开',wrap:'包得散了',mar:'没腌入味',soak:'沙没吐干净'};
/* 解析后厨单：后厨单｜19:00｜火候 1｜3号桌 回锅肉×2 赶时间 @四川；5号桌 拍黄瓜×1｜缺：五花肉｜冷柜：拍黄瓜×3 */
function parseOrder(txt){
 var c={s:'19:00',lv:1,t:[],lack:[],cold:{}};txt=(txt||'').replace(/\s+/g,' ').trim();
 txt.split(/[｜|]/).forEach(function(seg){seg=seg.trim();if(!seg||/^后厨单/.test(seg))return;
  var m;if((m=seg.match(/^(\d{1,2})[:：](\d{2})$/))){c.s=m[1]+':'+m[2];return}
  if((m=seg.match(/^火候\s*(\d+)/))){c.lv=+m[1];return}
  if((m=seg.match(/^缺[:：](.*)$/))){c.lack=m[1].split(/[、,，\s]+/).filter(Boolean);return}
  if((m=seg.match(/^冷柜[:：](.*)$/))){m[1].split(/[、,，；;]+/).forEach(function(x){var y=x.trim().match(/^(.+?)[×xX*](\d+)$/);if(y)c.cold[y[1].trim()]=+y[2]});return}
  seg.split(/[；;]/).forEach(function(tk){tk=tk.trim();if(!tk)return;var mm=tk.match(/^(\S+)\s+(.+?)[×xX*](\d+)(.*)$/);if(!mm){var m2=tk.match(/^(\S+)\s+(\S+)(.*)$/);if(!m2)return;mm=[0,m2[1],m2[2],'1',m2[3]]}
   var rest=(mm[4]||'').trim(),cz='';var z=rest.match(/@(\S+)/);if(z){cz=z[1];rest=rest.replace(z[0],'').trim()}
   c.t.push([mm[1],mm[2].trim(),Math.max(1,Math.min(12,+mm[3]||1)),rest,cz])})
 });return c}
function guessCz(n){var t=[[/寿司|刺身|天妇罗|味噌|拉面|乌冬|丼|关东煮|章鱼烧|大阪烧|寿喜烧/,'日本'],[/泡菜|拌饭|部队锅|冷面|炒年糕|韩式/,'韩国'],[/冬阴|绿咖喱|泰式|打抛/,'泰国'],[/河粉|越南/,'越南'],[/披萨|比萨|意面|意式|千层面|提拉米苏|烩饭/,'意大利'],[/法式|可颂|马卡龙|舒芙蕾|红酒炖/,'法国'],[/汉堡|热狗|薯条|炸鸡|美式/,'美国'],[/塔可|墨西哥|布里托/,'墨西哥'],[/咖喱|马沙拉|印度/,'印度'],[/海鲜饭|西班牙/,'西班牙'],[/麻婆|回锅|宫保|鱼香|水煮|川|辣子/,'四川'],[/白切|烧鹅|叉烧|虾饺|肠粉|粤|煲仔/,'广东'],[/红烧|糖醋|东坡|小笼|生煎|本帮/,'上海'],[/锅包|地三鲜|东北|小鸡炖/,'东北'],[/羊肉串|大盘鸡|抓饭|新疆/,'新疆']];for(var i=0;i<t.length;i++)if(t[i][0].test(n))return t[i][1];return '家常'}
function priceSug(tier,s){var base=[0,12,20,35,120][tier]||15;return Math.max(3,Math.round(base*(.6+s/100)))}

/* ===== 后厨：开灶 ===== */
var SPEED=0.5; /* 真实 1 秒 = 游戏 0.5 分钟 */
function fmt(min){min=Math.round(min);var h=Math.floor(min/60)%24,m=min%60;return (h<10?'0':'')+h+':'+(m<10?'0':'')+m}
function E(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function escH(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function mount(root,cfg){
 if(root.__hc)return;root.__hc=1;
 var G={cfg:cfg,clock:0,start:0,run:true,ended:false,tk:[],rc:{},prep:{},st:{},pass:[],cold:{},flaws:{},tab:'prep',pick:null,sub:'ing',game:null,tipT:0,lv:cfg.lv||0};
 var hm=(cfg.s||'19:00').split(':');G.start=G.clock=(+hm[0])*60+(+hm[1]||0);
 Object.keys(cfg.cold||{}).forEach(function(k){G.cold[k]=cfg.cold[k]});
 cfg.t.forEach(function(t,i){var cz=t[4]||guessCz(t[1]);if(!G.rc[t[1]]){var r=recipe(t[1],cz,/日本|韩国|泰|越|意|法|美|墨|印|西班牙/.test(cz)?'外国':'中国');G.rc[t[1]]=r;
   var pp={};r.need.concat(r.bonus).forEach(function(x){var k=IG[x][0],s=steps(x,k,r.m);if(s.length)pp[x]={need:s,q:{},t0:null}});G.prep[t[1]]=pp}
  var rush=/赶时间|急|快点|赶/.test(t[3]);
  G.tk.push({id:i,tb:t[0],dish:t[1],n:t[2],note:t[3],arr:G.start+i*5,pat:rush?28:45,got:[],left:false,wait:0})});
 /* 骨架 */
 root.innerHTML='';root.classList.add('hc-on');
 var top=E('div','hc-top','<b class="hc-clk"></b><span class="hc-st"></span><button type="button" data-x="pause">暂停</button><button type="button" data-x="speed">1×</button><button type="button" data-x="end">收工</button>');
 var tks=E('div','hc-tks'),tabs=E('div','hc-tabs'),body=E('div','hc-body'),pass=E('div','hc-pass'),tip=E('div','hc-tip'),ovl=E('div','hc-ovl');
 [top,tks,tabs,body,pass,tip,ovl].forEach(function(x){root.appendChild(x)});
 function say(s){tip.textContent=s;G.tipT=Date.now()}
 /* 炊具 */
 var need={};Object.keys(G.rc).forEach(function(d){need[G.rc[d].m]=1});
 Object.keys(need).forEach(function(m){G.st[m]=newSt(m)});
 function newSt(m){return {m:m,dish:null,n:0,T:25,heat:0,used:{},order:[],food:0,d:0,burn:0,qi:0,liq:0,lid:false,inWin:0,cookT:0,stir:0,lastStir:0,flips:0,flipOk:0,mix:0,t:0,pieces:[],puffs:[],oilFilm:0,drained:0,unprep:{},startAt:0}}
 /* 票 */
 function tkLeft(t){return t.n-t.got.length}
 function renderTk(){tks.innerHTML=G.tk.map(function(t){var arr=G.clock>=t.arr,waited=arr?G.clock-t.arr:0,pct=Math.max(0,1-waited/t.pat),done=tkLeft(t)<=0;
  var hasPlate=G.pass.some(function(p){return p.dish===t.dish})||(G.cold[t.dish]>0);
  var st=!arr?'还没到 '+fmt(t.arr):t.left?'等不及走了':done?'吃上了':Math.round(waited)+' 分钟';
  return '<div class="hc-tk'+(t.left?' gone':done?' done':!arr?' wait':pct<.3?' hot':'')+'"><div class="tb">'+escH(t.tb)+'<small>'+escH(t.note||'')+'</small></div><div class="dn">'+escH(t.dish)+' ×'+t.n+'</div><div class="pb"><i style="width:'+(done||t.left||!arr?0:pct*100)+'%"></i></div><div class="sx">'+st+(t.got.length&&!done?' · 已上 '+t.got.length:'')+'</div>'+(arr&&!done&&!t.left&&hasPlate?'<button type="button" data-serve="'+t.id+'">上菜</button>':'')+'</div>'}).join('')}
 /* 标签 */
 function renderTabs(){var h='<button type="button" data-tab="prep" class="'+(G.tab==='prep'?'on':'')+'">🔪 备菜台</button>';
  Object.keys(G.st).forEach(function(m){var s=G.st[m],dot=s.dish?(s.burn>15?'⚠':s.T>VS[m].hi?'🔴':s.T>=VS[m].lo?'🟢':'🟠'):'';h+='<button type="button" data-tab="'+m+'" class="'+(G.tab===m?'on':'')+'">'+VS[m].nm+(s.dish?' '+dot+Math.round(Math.min(s.d,150))+'%':'')+'</button>'});
  tabs.innerHTML=h}
 /* 出菜口 */
 function renderPass(){var cold=Object.keys(G.cold).filter(function(k){return G.cold[k]>0});
  pass.innerHTML='<b>出菜口</b>'+(G.pass.length?G.pass.map(function(p){var age=G.clock-p.at;return '<span class="'+(p.hot&&age>5?'cool':'')+'">'+escH(p.dish)+' '+p.g+p.s+(p.hot?' · '+(age>5?'凉了':'热的'):'')+'</span>'}).join(''):'<em>空的</em>')+(cold.length?'<b>冷柜</b>'+cold.map(function(k){return '<span>'+escH(k)+' ×'+G.cold[k]+'</span>'}).join(''):'')}
 /* 备菜台 */
 function prepList(){var ds=Object.keys(G.prep);if(!G.pick||!G.prep[G.pick])G.pick=ds[0];
  var h='<div class="hc-pick">'+ds.map(function(d){return '<button type="button" data-pick="'+escH(d)+'" class="'+(d===G.pick?'on':'')+'">'+escH(d)+'</button>'}).join('')+'</div>';
  var pp=G.prep[G.pick],ks=Object.keys(pp);
  if(!ks.length)h+='<div class="hc-mu">这道菜不用备料，直接上灶。</div>';
  h+=ks.map(function(x){var p=pp[x],lack=(G.cfg.lack||[]).indexOf(x)>=0;return '<div class="hc-ing'+(lack?' lack':'')+'"><span class="nm">'+EMO[IG[x][0]]+' '+escH(x)+(lack?'<small>缺货，会用合成料顶</small>':'')+'</span>'+p.need.map(function(s){var q=p.q[s];var lab=PS[s][0];
   if((s==='mar'||s==='soak')&&p.t0!=null){var el=G.clock-p.t0,goal=s==='mar'?5:10;lab+=' '+Math.min(goal,Math.floor(el))+'/'+goal+'分'}
   return '<button type="button" data-prep="'+escH(x)+'|'+s+'"'+((s==='mar'||s==='soak')&&p.t0!=null?' data-tm="'+escH(x)+'|'+s+'"':'')+' class="'+(q!=null?(q>=.8?'ok':q>=.5?'mid':'bad'):p.t0!=null&&(s==='mar'||s==='soak')?'mid':'')+'">'+lab+(q!=null&&s!=='mar'&&s!=='soak'?' '+Math.round(q*100):'')+'</button>'}).join('')+'</div>'}).join('');
  return h}
 /* 小游戏 */
 function openGame(x,s){var d=G.pick;G.game={dish:d,x:x,s:s,taps:0,cuts:[],t:0,pos:0,dir:1,gut:{}};
  if(s==='mar'||s==='soak'){var p=G.prep[d][x];if(p.t0==null){p.t0=G.clock;say('开始'+PS[s][0]+'，计时在走，先去忙别的')}G.game=null;draw();return}
  draw()}
 function gameHTML(){var g=G.game,ps=PS[g.s];var h='<div class="hc-game"><div class="gt">'+escH(g.x)+' · '+ps[0]+'<small>'+ps[1]+'</small></div><canvas class="gc" width="320" height="150"></canvas>';
  if(g.s==='cut')h+='<div class="gb"><button type="button" data-g="chop" class="big">🔪 切（'+g.cuts.length+'/5）</button></div>';
  else if(g.s==='gut')h+='<div class="gb">'+[['open','开膛'],['take','掏内脏'],['film','撕黑膜']].map(function(a){return '<button type="button" data-g="'+a[0]+'" class="'+(g.gut[a[0]]?'ok':'')+'">'+a[1]+'</button>'}).join('')+'</div>';
  else h+='<div class="gb"><button type="button" data-g="tap" class="big">'+({wash:'🫧 搓',scale:'🐟 刮',devein:'🦐 挑',beat:'🥚 搅',knead:'✊ 揉',wrap:'🥟 包'}[g.s]||'👆')+'（'+g.taps+'/'+ps[2]+'）</button></div>';
  h+='<div class="gb"><button type="button" data-g="done" class="gr">好了</button></div></div>';return h}
 function gameQ(){var g=G.game,ps=PS[g.s];if(g.s==='cut'){if(!g.cuts.length)return 0;var e=g.cuts.reduce(function(a,c,i){return a+Math.abs(c-(i+1)/6)},0)/g.cuts.length;return Math.max(0,Math.min(1,1-e*5))*Math.min(1,g.cuts.length/5)}
  if(g.s==='gut')return (g.gut.open?1:0)/3+(g.gut.take?1:0)/3+(g.gut.film?1:0)/3;return Math.min(1,g.taps/ps[2])}
 function drawGame(){var g=G.game;if(!g)return;var cv=root.querySelector('.gc');if(!cv)return;var c=cv.getContext('2d'),col=IG[g.x][1];c.clearRect(0,0,320,150);
  c.fillStyle='#6b4a2f';c.fillRect(20,100,280,40);c.fillStyle='#8a6440';c.fillRect(20,96,280,8);
  var q=gameQ();
  if(g.s==='cut'){var n=g.cuts.length;c.fillStyle=col;c.fillRect(60,62,200,34);c.strokeStyle='rgba(255,255,255,.35)';for(var i=1;i<6;i++){c.beginPath();c.moveTo(60+200*i/6,58);c.lineTo(60+200*i/6,100);c.stroke()}
   c.strokeStyle='#111';c.lineWidth=2;g.cuts.forEach(function(x){c.beginPath();c.moveTo(60+200*x,58);c.lineTo(60+200*x,100);c.stroke()});c.lineWidth=1;
   var kx=60+200*g.pos;c.fillStyle='#cfd6dc';c.fillRect(kx-2,14,4,48);c.fillStyle='#3b2a1d';c.fillRect(kx-4,4,8,14)}
  else if(g.s==='scale'||g.s==='gut'){c.fillStyle=col;c.beginPath();c.ellipse(150,78,95,28,0,0,6.3);c.fill();c.beginPath();c.moveTo(240,78);c.lineTo(285,52);c.lineTo(285,104);c.fill();c.fillStyle='#222';c.beginPath();c.arc(80,72,4,0,6.3);c.fill();
   if(g.s==='scale'){var left=Math.round(40*(1-q));c.fillStyle='rgba(255,255,255,.55)';for(var j=0;j<left;j++){c.beginPath();c.arc(95+(j*37)%130,62+(j*13)%34,3,0,6.3);c.fill()}}
   else{if(g.gut.open){c.strokeStyle='#7a1d1d';c.lineWidth=3;c.beginPath();c.moveTo(100,92);c.lineTo(200,92);c.stroke();c.lineWidth=1}if(g.gut.open&&!g.gut.take){c.fillStyle='#7a2e3a';c.beginPath();c.ellipse(150,88,30,8,0,0,6.3);c.fill()}if(g.gut.take&&!g.gut.film){c.fillStyle='#222';c.fillRect(110,86,80,4)}}}
  else{var cx=160;c.fillStyle=g.s==='beat'?'#eee':col;c.beginPath();c.ellipse(cx,76,g.s==='beat'?70:60,g.s==='beat'?26:30,0,0,6.3);c.fill();
   if(g.s==='beat'){c.fillStyle=q>.9?'#f5d76e':'#f0c020';c.beginPath();c.ellipse(cx,72,60,18,0,0,6.3);c.fill();if(q<.9){c.fillStyle='#ff9f00';c.beginPath();c.arc(cx-12,72,9,0,6.3);c.arc(cx+14,74,9,0,6.3);c.fill()}}
   if(g.s==='wash'){var dirt=Math.round(14*(1-q));c.fillStyle='#5a4128';for(var k=0;k<dirt;k++){c.beginPath();c.arc(cx-45+(k*29)%95,62+(k*11)%28,3.2,0,6.3);c.fill()}c.fillStyle='rgba(140,200,255,.5)';for(var w=0;w<g.taps%5+3;w++){c.beginPath();c.arc(cx-50+Math.random()*100,40+Math.random()*20,3,0,6.3);c.fill()}}
   if(g.s==='devein'){c.fillStyle='#ff8a65';for(var s2=0;s2<6;s2++){c.beginPath();c.arc(70+s2*36,80,12,Math.PI,0);c.fill();if(s2>=g.taps){c.fillStyle='#333';c.fillRect(60+s2*36,72,20,2);c.fillStyle='#ff8a65'}}}
   if(g.s==='knead'||g.s==='wrap'){c.fillStyle=q>.8?'#f6ecd2':'#e7d7ad';c.beginPath();c.ellipse(cx,76,60-q*8,28+q*4,0,0,6.3);c.fill();if(g.s==='wrap'){for(var d2=0;d2<Math.min(8,g.taps);d2++){c.fillStyle='#f4ead0';c.beginPath();c.ellipse(40+d2*34,124,13,8,0,0,6.3);c.fill()}}}}
  c.fillStyle='#FFE3B0';c.font='12px sans-serif';c.fillText('完成度 '+Math.round(q*100)+'%',10,16)}
 function gameAct(a){var g=G.game;if(!g)return;
  if(a==='tap'){g.taps++}
  if(a==='chop'){if(g.cuts.length<5){g.cuts.push(g.pos);g.cuts.sort()}}
  if(a==='open'||a==='take'||a==='film'){if(a==='take'&&!g.gut.open){say('先开膛');return}if(a==='film'&&!g.gut.take){say('先掏内脏');return}g.gut[a]=1}
  if(a==='done'){var q=gameQ();G.prep[g.dish][g.x].q[g.s]=q;say(g.x+' · '+PS[g.s][0]+' '+(q>=.8?'干净利落':q>=.5?'还凑合':'糊弄过去了'));G.game=null;draw();return}
  if(g.s==='cut'&&g.cuts.length>=5||g.s==='gut'&&g.gut.film||g.s!=='cut'&&g.s!=='gut'&&g.taps>=PS[g.s][2]){gameAct('done');return}
  draw()}
 /* 上灶 */
 function canStart(m){return Object.keys(G.rc).filter(function(d){return G.rc[d].m===m&&remaining(d)>0})}
 function remaining(d){var n=0;G.tk.forEach(function(t){if(t.dish===d&&!t.left)n+=tkLeft(t)});G.pass.forEach(function(p){if(p.dish===d)n--});Object.keys(G.st).forEach(function(m){if(G.st[m].dish===d)n-=G.st[m].n});if(G.rc[d]&&G.rc[d].m==='bowl')n-=G.cold[d]||0;return n}
 function startDish(m,d,n){var s=newSt(m);s.dish=d;s.n=n;s.startAt=G.clock;G.st[m]=s;say(VS[m].nm+'：'+d+' ×'+n+' 上灶');draw()}
 function stationHTML(m){var s=G.st[m],v=VS[m];
  if(!s.dish){var ds=canStart(m),h='<div class="hc-mu">'+v.nm+'空着。挑一道上灶：</div><div class="hc-pick">';
   var all=Object.keys(G.rc).filter(function(d){return G.rc[d].m===m});
   h+=all.map(function(d){var r=remaining(d),pp=G.prep[d],undone=Object.keys(pp).filter(function(x){return pp[x].need.some(function(st){return pp[x].q[st]==null&&(st!=='mar'&&st!=='soak'||pp[x].t0==null)})}).length;
    return '<div class="hc-sd"><b>'+escH(d)+'</b><small>还要 '+Math.max(0,r)+' 份'+(undone?' · 有 '+undone+' 样料没备好':' · 料备好了')+'</small>'+(r>0?[1,2,3,4,6,8,10].filter(function(k){return k<=v.cap&&k<=Math.max(r,m==='bowl'?v.cap:1)}).map(function(k){return '<button type="button" data-start="'+m+'|'+escH(d)+'|'+k+'">'+k+' 份</button>'}).join(''):m==='bowl'?[2,4,6].map(function(k){return '<button type="button" data-start="'+m+'|'+escH(d)+'|'+k+'">备 '+k+' 份</button>'}).join(''):'')+'</div>'}).join('');
   return h+'</div>'}
  var r=G.rc[s.dish];
  var h='<div class="hc-rc"><b>'+escH(s.dish)+' ×'+s.n+'</b><span>'+escH(r.cz)+' · '+MLABEL[m]+'</span><div class="rq">需：'+r.need.map(function(x){return '<i class="'+(s.used[x]?'ok':'')+'">'+escH(x)+'</i>'}).join('、')+(r.bonus.length?'（'+r.bonus.join('/')+' 加分）':'')+'</div></div>';
  h+='<div class="hc-cv"><canvas class="sc" width="320" height="190"></canvas></div><div class="hc-g4"></div>';
  if(HOT[m])h+='<div class="hc-heat">'+HL.map(function(x,i){return '<button type="button" data-heat="'+i+'" class="'+(s.heat===i?'on h'+i:'')+'">'+x+'</button>'}).join('')+'</div>';
  h+='<div class="hc-sub"><button type="button" data-sub="ing" class="'+(G.sub==='ing'?'on':'')+'">🥬 食材</button><button type="button" data-sub="sea" class="'+(G.sub==='sea'?'on':'')+'">🧂 油盐调味</button></div><div class="hc-grid">';
  var items=r.need.concat(r.bonus,r.dis);if(HOT[m])['食用油','清水','醋','白糖','食盐'].forEach(function(x){if(items.indexOf(x)<0)items.push(x)});
  var seen={};items=items.filter(function(x){if(seen[x]||!IG[x])return false;seen[x]=1;return true});
  var isS=function(x){var k=IG[x][0];return k==='salt'||k==='sweet'||k==='oil'||k==='liq'||k==='fin'};
  items.filter(function(x){return G.sub==='sea'?isS(x):!isS(x)}).forEach(function(x){var k=IG[x][0],pp=G.prep[s.dish][x],ready=!pp||pp.need.every(function(st){return pp.q[st]!=null||((st==='mar'||st==='soak')&&pp.t0!=null)});
   h+='<button type="button" data-add="'+escH(x)+'" class="'+(s.used[x]?'u':'')+(ready?'':' raw')+'"><span>'+EMO[k]+'</span>'+escH(x)+(s.used[x]?'<em>×'+s.used[x]+'</em>':'')+(ready?'':'<small>未处理</small>')+'</button>'});
  h+='</div><div class="hc-acts">'+ACTS[m].map(function(a){return '<button type="button" data-act="'+a[0]+'" class="'+a[2]+'">'+a[1]+'</button>'}).join('')+'<button type="button" data-act="plate" class="gr">🍽 出锅装盘</button></div>';
  return h}
 /* 下料、动作 */
 function addIng(m,x){var s=G.st[m];if(!s.dish)return;var r=G.rc[s.dish],k=IG[x][0];s.used[x]=(s.used[x]||0)+1;s.order.push([x,s.t,s.T]);
  var pp=G.prep[s.dish][x];if(pp&&s.used[x]===1){pp.need.forEach(function(st){if(pp.q[st]==null&&!((st==='mar'||st==='soak')&&pp.t0!=null))s.unprep[x+st]=st})}
  if(s.used[x]===1)pieces(s,x);
  if(k==='oil'&&x!=='一锅油')s.oilFilm=1;
  var food={meat:1,sea:1,veg:1,egg:1,grain:1,fruit:1,dairy:1};if(food[k]&&s.used[x]===1){s.food++;s.T=Math.max(25,s.T-22*Math.min(2,1+(s.n-1)*.25))}
  if(k==='liq'&&HOT[m])s.T=Math.min(s.T,70);
  say(EMO[k]+' '+x+(s.used[x]>1?' ×'+s.used[x]:'')+(pp&&Object.keys(s.unprep).some(function(u){return u.indexOf(x)===0})?' · 没处理就下锅了':''));draw()}
 function pieces(s,x){var k=IG[x][0],col=IG[x][1];if(k==='oil'){if(x==='一锅油')s.liq+=14;return}if(k==='liq'){s.liq+=x==='冰块'?3:9;return}
  var cnt=({meat:9,sea:8,veg:8,egg:6,grain:10,aro:5,hot:5,fruit:6,dairy:4,fin:6,sweet:4,salt:3}[k]||0)*Math.min(2,1+(s.n-1)*.3);
  for(var i=0;i<cnt;i++)s.pieces.push({x:160+(Math.random()-.5)*90,y:70+Math.random()*30,vx:(Math.random()-.5)*2,vy:-Math.random()*2,c:col,r:k==='salt'||k==='sweet'?1.6:3+Math.random()*3.5,k:k,sq:k==='meat'||k==='veg'||k==='grain'});
  if(k==='salt'||k==='sweet')for(var j=0;j<8;j++)s.puffs.push({x:160+(Math.random()-.5)*60,y:40,vx:(Math.random()-.5)*.8,vy:1.4,a:1,c:'#fff',r:1.2,dust:1})}
 function act(m,a){var s=G.st[m];if(!s.dish)return;
  if(a==='stir'||a==='mix'){s.stir++;s.lastStir=s.t;if(a==='mix')s.mix++;s.pieces.forEach(function(p){p.vx+=(Math.random()-.5)*5;p.vy-=Math.random()*3});say(a==='mix'?'拌了一下':'翻了一下')}
  if(a==='toss'){s.stir++;s.lastStir=s.t;s.pieces.forEach(function(p){p.vy-=6+Math.random()*5;p.vx+=(Math.random()-.5)*3});
   if(s.T>=200&&s.food){s.qi=Math.min(100,s.qi+9/Math.sqrt(s.n));say('火苗窜起来了，锅气上来了');for(var i=0;i<6;i++)s.puffs.push({x:160+(Math.random()-.5)*80,y:80,vx:(Math.random()-.5),vy:-2-Math.random()*2,a:1,c:'#ff9a3c',r:5,fire:1})}else say(s.food?'油温不够，颠了也没锅气':'锅里还没东西')}
  if(a==='flip'){s.flips++;s.lastStir=s.t;if(s.d>=35&&s.d<=75)s.flipOk=1;s.pieces.forEach(function(p){p.vy-=4});say(s.d<35?'翻早了，底下还没上色':s.d>75?'翻晚了，底面有点过':'翻得正好，底面金黄')}
  if(a==='lid'){s.lid=!s.lid;say(s.lid?(m==='oven'?'关上烤箱门':'盖上盖子'):(m==='oven'?'打开烤箱门':'揭开盖子'))}
  if(a==='drain'){s.drained=1;s.T=Math.max(25,s.T-10);say('捞起来控控油')}
  if(a==='plate'){plate(m);return}
  draw()}
 /* 模拟 */
 function sim(s,dt){if(!s.dish)return;var m=s.m,v=VS[m];s.t+=dt;var tgt=v.hl[s.heat];
  if(m==='oven'&&!s.lid)tgt=Math.min(tgt,130);
  if(m==='steam')tgt=s.heat&&s.liq>0?(s.lid?tgt:Math.min(tgt,92)):s.heat?tgt:25;
  if(s.liq>0&&(m==='pot'||m==='steam'||m==='wok'||m==='pan'))tgt=Math.min(tgt,m==='pot'&&s.lid?106:102);
  s.T+=(tgt-s.T)*Math.min(1,dt*(s.liq>0?.35:.6));
  if(s.liq>0&&s.T>=99&&m!=='fry')s.liq=Math.max(0,s.liq-dt*(s.lid?.06:.2)*(s.heat>=3?2.2:s.heat===2?1:.5));
  if(!s.food)return;var bat=1/(1+(s.n-1)*.15);
  if(!HOT[m]){s.d=Math.min(130,s.mix*12/Math.max(1,s.n*.4));return}
  var r=Math.max(0,(s.T-60)/((v.lo+v.hi)/2-60));if(m==='steam'&&!s.lid)r*=.35;if(m==='oven'&&!s.lid)r*=.4;
  s.d+=dt*v.rate*Math.min(1.6,r)*bat*(m==='fry'&&s.liq<5?.3:1);s.cookT+=dt;if(s.T>=v.lo&&s.T<=v.hi)s.inWin+=dt;
  var idle=s.t-s.lastStir;
  if(s.T>v.hi+8)s.burn+=dt*(s.T-v.hi)/25*(m==='wok'&&idle<2.5?.25:1);
  if(m==='wok'&&idle>3.5&&s.T>170)s.burn+=dt*1.6;
  if(!s.oilFilm&&s.liq<=0&&(m==='wok'||m==='pan')&&s.T>150)s.burn+=dt*1.2;
  if(m==='pot'&&s.liq<=0&&s.T>110)s.burn+=dt*2.5;
  if(s.d>118)s.burn+=dt*.8;s.burn=Math.min(100,s.burn);
  if(m==='wok')s.qi=Math.max(0,s.qi-dt*.6);
  if(s.T>v.hi+15&&Math.random()<.3)s.puffs.push({x:160+(Math.random()-.5)*70,y:85,vx:(Math.random()-.5)*.5,vy:-1,a:.8,c:s.burn>15?'#3a3a3a':'#bbb',r:7});
  if(s.T>=95&&(s.liq>0||m==='steam')&&Math.random()<.5)s.puffs.push({x:160+(Math.random()-.5)*90,y:m==='steam'?40:80,vx:(Math.random()-.5)*.4,vy:-.8,a:.6,c:'#eef',r:8})}
 /* 打分 */
 function grade(x){return x>=90?'S':x>=80?'A':x>=70?'B':x>=60?'C':'D'}
 function score(s){var r=G.rc[s.dish],m=s.m,u=s.used,notes=[],sc={},cook=!HOT[m];
  /* 备菜 25 */
  var pq=[],pf=[];Object.keys(G.prep[s.dish]).forEach(function(x){if(!u[x])return;var p=G.prep[s.dish][x];p.need.forEach(function(st){var q;
   if(st==='mar'||st==='soak'){if(p.t0==null)q=0;else{var el=Math.min(s.startAt,G.clock)-p.t0,goal=st==='mar'?5:10;q=Math.min(1,Math.max(0,(G.clock-p.t0))/goal)}}else q=p.q[st]==null?0:p.q[st];
   pq.push(q);if(q<.6)pf.push((st==='wash'||st==='cut'?x:'')+FLAW[st])})});
  sc.prep=pq.length?Math.round(25*pq.reduce(function(a,b){return a+b},0)/pq.length):25;pf.slice(0,2).forEach(function(f){notes.push(f)});
  /* 火候 25 */
  sc.fire=cook?25:s.cookT>0?Math.round(25*Math.min(1,s.inWin/Math.max(1,s.cookT)*1.15)):0;
  var d=s.d;sc.done=d>=90&&d<=110?15:d>=80&&d<=120?10:d>=65&&d<=130?6:1;if(d<80)notes.push(cook?'没拌匀':'有点生');if(d>120&&!cook)notes.push('做过头了');
  /* 用料 */
  var req=r.need.filter(function(x){var k=IG[x][0];return k!=='salt'&&k!=='sweet'&&k!=='oil'&&k!=='liq'}),got=req.filter(function(x){return u[x]}).length;
  var ing=req.length?got/req.length:1;var miss=req.filter(function(x){return!u[x]});if(miss.length)notes.push('少了'+miss.slice(0,2).join('、'));
  var wrong=r.dis.filter(function(x){return u[x]});if(wrong.length)notes.push('多放了'+wrong.slice(0,2).join('、'));
  var lack=req.filter(function(x){return u[x]&&(G.cfg.lack||[]).indexOf(x)>=0});if(lack.length)notes.push(lack.join('、')+'用合成料顶的');
  /* 调味 15：放没放、放多少 */
  var seas=r.need.filter(function(x){var k=IG[x][0];return k==='salt'||k==='sweet'}),hi=1+Math.floor(s.n/2)+1,ss=0;
  seas.forEach(function(x){var c=u[x]||0;ss+=c>=1&&c<=hi?1:c>hi?.35:0;if(c>hi)notes.push((/醋/.test(x)?'醋':/糖/.test(x)?'糖':/盐|酱油|生抽|老抽|鱼露/.test(x)?'盐':x)+'放多了')});
  ['醋','白糖','食盐'].forEach(function(x){if(seas.indexOf(x)<0&&(u[x]||0)>=2)notes.push((x==='白糖'?'糖':x==='食盐'?'盐':x)+'放多了'),ss-=.5});
  sc.taste=Math.max(0,Math.round(15*(seas.length?ss/seas.length:1)));
  var oils=0;Object.keys(u).forEach(function(x){if(IG[x][0]==='oil'&&x!=='一锅油')oils+=u[x]});if(oils>1+Math.floor(s.n/2)+1){sc.taste=Math.max(0,sc.taste-4);notes.push('油放太多，腻')}
  /* 手法 10 */
  var ord=s.order.map(function(o){return IG[o[0]][0]}),fi=function(ks){for(var i=0;i<ord.length;i++)if(ks.indexOf(ord[i])>=0)return i;return 99};
  var iO=fi(['oil','liq']),iA=fi(['aro','hot']),iM=fi(['meat','sea','veg','egg','grain']),iS=fi(['salt']),o=0;if(iO<=iM)o++;if(iA<=iM||iA===99)o++;if(iS>=iM||iS===99)o++;
  var hk=0;if(m==='wok'){hk=Math.min(6,s.qi/10)+(s.stir>=6?1:0);if(s.qi<30)notes.push('锅气不足');else if(s.qi>=60)notes.push('锅气足')}
  else if(m==='pan'){hk=s.flipOk?6:s.flips?3:0;if(!s.flips)notes.push('一面焦一面生')}
  else if(m==='fry'){var pre=s.order.filter(function(o2){return 'meat sea veg grain egg'.indexOf(IG[o2[0]][0])>=0})[0];hk=pre&&pre[2]>=150?6:2;if(pre&&pre[2]<150)notes.push('油温低就下锅，吸油了')}
  else if(m==='oven'){hk=s.lid?6:2;if(!s.lid)notes.push('烤箱门没关')}
  else if(m==='steam'){hk=s.lid?6:1;if(!s.lid)notes.push('漏气了')}
  else if(m==='pot'){hk=s.liq>0?5:1;if(s.stir>=2)hk++;if(s.liq<=0)notes.push('汤烧干了')}
  else hk=Math.min(6,s.mix);
  sc.skill=Math.round(Math.min(10,hk+o*1.4));
  sc.ing=Math.round(10*ing)+Math.min(2,r.bonus.filter(function(x){return u[x]}).length)-3*wrong.length-2*lack.length;
  var pen=Math.round(s.burn*.4);if(s.burn>12)notes.unshift(s.burn>40?'糊了':'有点焦');
  /* 火候不到门槛（玩家等级）：等级低扣分 */
  var lvPen=Math.max(0,(r.tier*2-1)-G.lv)*2;
  var total=Math.max(0,Math.min(100,sc.prep+sc.fire+sc.done+Math.max(0,sc.ing)+sc.taste+sc.skill-pen-lvPen+ (sc.prep>=23?0:0)));
  if(total>=90)notes.unshift('惊艳');
  return {s:total,g:grade(total),notes:notes,sc:sc,pen:pen}}
 function plate(m){var s=G.st[m];if(!s.food){say('锅里还没有主料');return}
  var r=score(s),hot=HOT[m]&&!/凉|拌|冰|冷/.test(s.dish);
  if(m==='bowl'){G.cold[s.dish]=(G.cold[s.dish]||0)+s.n;G.coldQ=G.coldQ||{};G.coldQ[s.dish]=r}
  else for(var i=0;i<s.n;i++)G.pass.push({dish:s.dish,s:r.s,g:r.g,notes:r.notes,hot:hot,at:G.clock});
  (G.made=G.made||[]).push({dish:s.dish,n:s.n,s:r.s,g:r.g,notes:r.notes,at:G.clock});
  r.notes.forEach(function(n){G.flaws[n]=(G.flaws[n]||0)+1});
  say('🍽 '+s.dish+' ×'+s.n+' 出锅：'+r.g+' '+r.s+' 分'+(r.notes.length?' · '+r.notes.slice(0,3).join('、'):''));
  G.st[m]=newSt(m);draw()}
 /* 上菜 */
 function serve(id){var t=G.tk[id];if(!t||t.left)return;var need=tkLeft(t);
  while(need>0){var i=-1;for(var j=0;j<G.pass.length;j++)if(G.pass[j].dish===t.dish){i=j;break}
   if(i>=0){var p=G.pass.splice(i,1)[0];var cool=p.hot?Math.max(0,G.clock-p.at-5):0;t.got.push({s:Math.max(0,p.s-Math.round(cool)),g:p.g,notes:p.notes.concat(cool>3?['端上去凉了']:[]),at:G.clock,wait:G.clock-t.arr});need--;continue}
   if(G.cold[t.dish]>0){G.cold[t.dish]--;var q=(G.coldQ&&G.coldQ[t.dish])||{s:80,g:'A',notes:[]};t.got.push({s:q.s,g:q.g,notes:q.notes,at:G.clock,wait:G.clock-t.arr});need--;continue}break}
  say(t.tb+' 上了 '+t.dish);draw()}
 /* 画灶 */
 function drawSt(){var m=G.tab,s=G.st[m];if(!s||!s.dish)return;var cv=root.querySelector('.sc');if(!cv)return;var cx=cv.getContext('2d'),W=320,H=190;cx.clearRect(0,0,W,H);
  var gr=cx.createRadialGradient(W/2,H*.7,10,W/2,H*.7,180);gr.addColorStop(0,'rgba(255,140,60,'+(s.heat*.08)+')');gr.addColorStop(1,'rgba(0,0,0,0)');cx.fillStyle=gr;cx.fillRect(0,0,W,H);
  if(s.heat&&HOT[m]&&m!=='oven'){cx.fillStyle='#2a2522';cx.fillRect(70,172,180,10);var n=4+s.heat*4;for(var i=0;i<n;i++){var fx=90+i*(140/n),fh=8+s.heat*6+Math.random()*8,fg=cx.createLinearGradient(0,172,0,172-fh);fg.addColorStop(0,'#3d7bff');fg.addColorStop(.35,'#ff9a2e');fg.addColorStop(1,'rgba(255,220,120,0)');cx.fillStyle=fg;cx.beginPath();cx.moveTo(fx-5,172);cx.quadraticCurveTo(fx,172-fh*1.4,fx+5,172);cx.fill()}}
  if(m==='wok'||m==='pan'||m==='fry'||m==='pot'){var deep={wok:46,pan:18,fry:52,pot:62}[m],top=m==='pot'?96:118;
   cx.fillStyle=m==='pot'?'#5a3b2a':'#33363b';cx.beginPath();cx.ellipse(W/2,top,110,26,0,0,Math.PI);cx.lineTo(W/2-110+(m==='pot'?6:30),top+deep);cx.ellipse(W/2,top,110,26+deep,0,Math.PI,0,true);cx.fill();
   cx.fillStyle=m==='pot'?'#6e4a35':'#4a4e55';cx.beginPath();cx.ellipse(W/2,top,110,26,0,0,6.3);cx.fill();cx.fillStyle=m==='pot'?'#2c1d14':'#1c1d20';cx.beginPath();cx.ellipse(W/2,top+3,100,21,0,0,6.3);cx.fill();
   if(m==='wok'||m==='pan'){cx.fillStyle='#5b3a22';cx.fillRect(W/2+108,top-4,60,8)}
   if(s.liq>0){cx.fillStyle=m==='fry'?'rgba(240,190,70,.75)':/红|酱|卤|咖喱/.test(s.dish)?'rgba(150,70,30,.8)':'rgba(200,170,110,.65)';cx.beginPath();cx.ellipse(W/2,top+6,Math.min(96,40+s.liq*4),Math.min(19,8+s.liq),0,0,6.3);cx.fill();if(s.T>=99||m==='fry'&&s.T>150)for(var b=0;b<5;b++){cx.strokeStyle='rgba(255,255,255,.5)';cx.beginPath();cx.arc(W/2+(Math.random()-.5)*120,top+6+(Math.random()-.5)*14,2+Math.random()*2,0,6.3);cx.stroke()}}
   if(s.lid&&m==='pot'){cx.fillStyle='#8a6a50';cx.beginPath();cx.ellipse(W/2,top-8,104,24,0,Math.PI,0);cx.fill();cx.fillRect(W/2-10,top-38,20,8)}}
  else if(m==='steam'){cx.fillStyle='#3a3f45';cx.fillRect(W/2-100,148,200,24);for(var k=0;k<2;k++){cx.fillStyle=k?'#c9a46a':'#b8925a';cx.fillRect(W/2-90,112-k*34,180,34);cx.strokeStyle='#8a6a3a';for(var l=0;l<9;l++){cx.beginPath();cx.moveTo(W/2-90+l*22,112-k*34);cx.lineTo(W/2-90+l*22,146-k*34);cx.stroke()}}if(s.lid){cx.fillStyle='#d6b47a';cx.beginPath();cx.ellipse(W/2,78,96,22,0,Math.PI,0);cx.fill()}}
  else if(m==='oven'){cx.fillStyle='#2b2e33';cx.fillRect(W/2-110,40,220,136);cx.fillStyle=s.heat?'rgba(255,'+(120-s.heat*20)+',40,'+(.25+s.heat*.15)+')':'#15171a';cx.fillRect(W/2-92,58,184,92);if(!s.lid){cx.fillStyle='#45494f';cx.fillRect(W/2-110,150,220,22)}cx.strokeStyle='#777';cx.strokeRect(W/2-92,58,184,92)}
  else if(m==='bowl'){cx.fillStyle='#f1ede4';cx.beginPath();cx.ellipse(W/2,108,100,22,0,0,6.3);cx.fill();cx.beginPath();cx.moveTo(W/2-100,108);cx.quadraticCurveTo(W/2,206,W/2+100,108);cx.fill();cx.fillStyle='#d8d1c2';cx.beginPath();cx.ellipse(W/2,110,90,17,0,0,6.3);cx.fill()}
  else{cx.fillStyle='rgba(220,235,255,.18)';cx.strokeStyle='rgba(220,235,255,.6)';cx.beginPath();cx.moveTo(W/2-50,40);cx.lineTo(W/2-40,176);cx.lineTo(W/2+40,176);cx.lineTo(W/2+50,40);cx.fill();cx.stroke();if(s.liq>0){var lv=Math.min(120,s.liq*8);cx.fillStyle='rgba(235,215,185,.85)';cx.fillRect(W/2-40,176-lv,80,lv)}}
  var floor={wok:130,pan:122,fry:132,pot:104,steam:104,oven:134,bowl:114,cup:168}[m],half={wok:80,pan:92,fry:80,pot:85,steam:80,oven:80,bowl:80,cup:34}[m],dn=Math.min(1,s.d/100),bn=s.burn/100;
  s.pieces.forEach(function(p){p.vy+=.35;p.x+=p.vx;p.y+=p.vy;p.vx*=.92;if(p.y<8){p.y=8;p.vy=Math.abs(p.vy)*.3}if(p.y>floor-p.r*.5){p.y=floor-p.r*.5;p.vy*=-.25;if(Math.abs(p.vy)<.5)p.vy=0}if(p.x<W/2-half){p.x=W/2-half;p.vx*=-.5}if(p.x>W/2+half){p.x=W/2+half;p.vx*=-.5}
   var c=hexmix(p.c,'#8a4a1c',p.k==='salt'||!HOT[m]?0:dn*.45);if(bn>0)c=hexmix(p.c,'#1a1210',Math.min(.9,bn*1.2+dn*.2));cx.fillStyle=c;if(p.sq){cx.save();cx.translate(p.x,p.y);cx.rotate(p.x*.1);cx.fillRect(-p.r,-p.r*.7,p.r*2,p.r*1.4);cx.restore()}else{cx.beginPath();cx.arc(p.x,p.y,p.r,0,6.3);cx.fill()}});
  s.puffs=s.puffs.filter(function(p){p.x+=p.vx;p.y+=p.vy;p.a-=p.dust?.02:.012;if(!p.dust)p.r+=.15;if(p.a<=0)return false;cx.globalAlpha=Math.max(0,p.a)*(p.fire?.9:.45);cx.fillStyle=p.c;cx.beginPath();cx.arc(p.x,p.y,p.r,0,6.3);cx.fill();cx.globalAlpha=1;return true})}
 function hexmix(a,b,t){var x=parseInt(a.slice(1),16),y=parseInt(b.slice(1),16);function c(sh){return Math.round(((x>>sh)&255)*(1-t)+((y>>sh)&255)*t)}return 'rgb('+c(16)+','+c(8)+','+c(0)+')'}
 function gauges(){var m=G.tab,s=G.st[m],box=root.querySelector('.hc-g4');if(!s||!box)return;var v=VS[m];
  var g2=m==='wok'?s.qi:m==='pot'||m==='steam'?Math.min(100,s.liq*6):!HOT[m]?Math.min(100,s.mix*16):Math.min(100,s.d*.8);
  var gg=[['温度',HOT[m]?Math.round(s.T)+'℃':'常温',HOT[m]?Math.min(100,s.T/(v.hl[3]+20)*100):30,s.T>=v.lo&&s.T<=v.hi?'#5bd38a':s.T>v.hi?'#ff5a3a':'#e6b866'],['熟度',Math.round(Math.min(s.d,150))+'%',Math.min(100,s.d),s.d>110?'#ff5a3a':'#ffb347'],[v.lab,Math.round(g2)+'%',g2,'#ff7a3a'],['焦糊',Math.round(s.burn)+'%',s.burn,'#888']];
  box.innerHTML=gg.map(function(x){return '<div><small>'+x[0]+'</small><b>'+x[1]+'</b><i><em style="width:'+x[2]+'%;background:'+x[3]+'"></em></i></div>'}).join('')}
 /* 总画 */
 function draw(){top.querySelector('.hc-clk').textContent=fmt(G.clock);top.querySelector('.hc-st').textContent=G.run?'营业中':'暂停';
  renderTk();renderTabs();renderPass();
  if(G.tab==='prep')body.innerHTML=G.game?gameHTML():prepList();else body.innerHTML=stationHTML(G.tab);
  drawGame();drawSt();gauges()}
 function liveTick(){top.querySelector('.hc-clk').textContent=fmt(G.clock);renderTk();renderTabs();renderPass();gauges();
  if(G.tab==='prep'&&!G.game)[].forEach.call(body.querySelectorAll('[data-tm]'),function(b){var a=b.dataset.tm.split('|'),p=G.prep[G.pick]&&G.prep[G.pick][a[0]];if(!p||p.t0==null)return;var goal=a[1]==='mar'?5:10,el=Math.min(goal,Math.floor(G.clock-p.t0));b.textContent=PS[a[1]][0]+' '+el+'/'+goal+'分';b.className=el>=goal?'ok':'mid'});
  if(Date.now()-G.tipT>3000){var s=G.st[G.tab];var t=!s||!s.dish?'':s.burn>20?'要糊了！关小火或者翻一翻':HOT[s.m]&&s.T>VS[s.m].hi?'太热了':HOT[s.m]&&s.food&&s.T<VS[s.m].lo?'火候还不到':s.d>=90&&s.d<=110?'可以出锅了':'';
   var late=G.tk.filter(function(t){return!t.left&&G.clock>=t.arr&&tkLeft(t)>0&&G.clock-t.arr>t.pat*.7});if(late.length)t=(t?t+'　':'')+late.map(function(x){return x.tb}).join('、')+' 在催了';tip.textContent=t}}
 /* 结束 */
 function finish(){G.ended=true;G.run=false;var lines=[],prices={};
  G.tk.forEach(function(t){if(!t.left&&tkLeft(t)>0&&G.clock>=t.arr)t.left=true});
  var dishes={};G.tk.forEach(function(t){dishes[t.dish]=1});
  var h='<div class="hc-sum"><div class="st">收工 · '+fmt(G.start)+'–'+fmt(G.clock)+'</div>';
  G.tk.forEach(function(t){var avg=t.got.length?Math.round(t.got.reduce(function(a,b){return a+b.s},0)/t.got.length):0,wait=t.got.length?Math.round(t.got[t.got.length-1].wait):0;
   var sat=!t.got.length?'没吃上':avg-Math.max(0,wait-25)>=85?'吃得很香':avg-Math.max(0,wait-25)>=70?'挺满意':avg-Math.max(0,wait-25)>=55?'一般':'不太满意';
   t.res={avg:avg,g:grade(avg),wait:wait,sat:sat};
   h+='<div class="sr"><b>'+escH(t.tb)+'</b><span>'+escH(t.dish)+' ×'+t.got.length+'/'+t.n+'</span><em>'+(t.got.length?grade(avg)+' '+avg:'—')+'</em><small>'+(t.got.length?'等了 '+wait+' 分钟 · '+sat:t.left?'等不及走了':'还没来')+'</small></div>'});
  h+='<div class="pr">定价（₵/份，随你定）'+Object.keys(dishes).map(function(d){var best=G.tk.filter(function(t){return t.dish===d&&t.res&&t.got.length}).map(function(t){return t.res.avg})[0]||70;return '<label>'+escH(d)+'<input type="number" min="0" inputmode="numeric" data-price="'+escH(d)+'" value="'+priceSug(G.rc[d].tier,best)+'"></label>'}).join('')+'</div>';
  h+='<div class="out"></div><div class="bb"><button type="button" data-x="copy" class="pri">复制结果</button><button type="button" data-x="back">回后厨</button></div><div class="hc-mu">复制后粘贴到对话框发送，客人的反应和账就接着写。复制不了就长按上面那段字。</div></div>';
  ovl.innerHTML=h;ovl.classList.add('on');root.classList.add('hc-end');outText()}
 function outText(){var o=ovl.querySelector('.out');if(!o)return'';var pr={};[].forEach.call(ovl.querySelectorAll('[data-price]'),function(i){pr[i.dataset.price]=i.value||0});
  var seg=G.tk.map(function(t){var r=t.res||{};return t.tb+'·'+t.dish+'×'+t.n+'：'+(t.got.length?(t.got.length<t.n?'上了 '+t.got.length+' 份，':'')+r.avg+'（'+r.g+'）等了 '+r.wait+' 分钟，'+r.sat:t.left?'没上，等不及走了':'还没来')});
  var fl=Object.keys(G.flaws).sort(function(a,b){return G.flaws[b]-G.flaws[a]}).filter(function(x){return x!=='惊艳'&&x!=='锅气足'}).slice(0,5);
  var cold=Object.keys(G.cold).filter(function(k){return G.cold[k]>0}).map(function(k){return k+'剩 '+G.cold[k]+' 份'});
  var txt='【后厨】'+fmt(G.start)+'–'+fmt(G.clock)+'｜'+seg.join('；')+(fl.length?'｜毛病：'+fl.join('、'):'')+(cold.length?'｜冷柜：'+cold.join('、'):'')+'｜定价：'+Object.keys(pr).map(function(k){return k+' ₵'+pr[k]}).join('、')+'｜火候 '+G.lv;
  o.textContent=txt;return txt}
 function copyT(t,ok,fail){function fb(){var a=document.createElement('textarea');a.value=t;a.style.position='fixed';a.style.opacity='0';document.body.appendChild(a);a.select();var r=false;try{r=document.execCommand('copy')}catch(e){}document.body.removeChild(a);r?ok():fail()}if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(ok,fb);else fb()}
 /* 事件 */
 root.addEventListener('click',function(e){var t=e.target,x;e.stopPropagation();
  if((x=t.closest('[data-x]'))){var k=x.dataset.x;if(k==='pause'){G.run=!G.run;x.textContent=G.run?'暂停':'继续'}if(k==='speed'){SPEED=SPEED===.5?1:.5;x.textContent=SPEED===.5?'1×':'2×'}if(k==='end')finish();if(k==='back'){ovl.classList.remove('on');root.classList.remove('hc-end');G.ended=false;G.run=true;G.noAuto=true}if(k==='copy'){var s=outText();copyT(s,function(){x.textContent='已复制，去对话框粘贴'},function(){x.textContent='长按上面那段字复制'})}draw();return}
  if((x=t.closest('[data-tab]'))){G.tab=x.dataset.tab;G.game=null;draw();return}
  if((x=t.closest('[data-pick]'))){G.pick=x.dataset.pick;draw();return}
  if((x=t.closest('[data-prep]'))){var a=x.dataset.prep.split('|');openGame(a[0],a[1]);return}
  if((x=t.closest('[data-g]'))){gameAct(x.dataset.g);return}
  if((x=t.closest('[data-start]'))){var b=x.dataset.start.split('|');startDish(b[0],b[1],+b[2]);return}
  if((x=t.closest('[data-heat]'))){var s0=G.st[G.tab];s0.heat=+x.dataset.heat;say(HL[s0.heat]);draw();return}
  if((x=t.closest('[data-sub]'))){G.sub=x.dataset.sub;draw();return}
  if((x=t.closest('[data-add]'))){addIng(G.tab,x.dataset.add);return}
  if((x=t.closest('[data-act]'))){act(G.tab,x.dataset.act);return}
  if((x=t.closest('[data-serve]'))){serve(+x.dataset.serve);return}});
 root.addEventListener('input',function(){outText()});
 ['touchstart','touchend','touchmove'].forEach(function(ev){root.addEventListener(ev,function(e){e.stopPropagation()},{passive:true})});
 /* 时钟 */
 var last=0,acc=0;
 function loop(ts){var dt=Math.min(.1,(ts-last)/1000||0);last=ts;
  if(G.run&&!G.ended){var gm=dt*SPEED;G.clock+=gm;Object.keys(G.st).forEach(function(m){sim(G.st[m],dt*SPEED*2)});
   G.tk.forEach(function(t){if(!t.left&&G.clock>=t.arr&&tkLeft(t)>0&&G.clock-t.arr>t.pat+20){t.left=true;say(t.tb+' 等不及，走了')}});
   if(G.game&&G.game.s==='cut'){G.game.pos+=G.game.dir*dt*.55;if(G.game.pos>1){G.game.pos=1;G.game.dir=-1}if(G.game.pos<0){G.game.pos=0;G.game.dir=1}}
   if(!G.noAuto&&G.tk.every(function(t){return t.left||tkLeft(t)<=0})&&G.tk.length){finish()}}
  drawSt();drawGame();acc+=dt;if(acc>.25){acc=0;if(!G.ended)liveTick()}
  requestAnimationFrame(loop)}
 draw();requestAnimationFrame(loop);
 return G;
}

/* ===== 后厨：样式与启动 ===== */
var CSS='.hc{font:14px/1.6 "PingFang SC","Noto Sans SC","Microsoft YaHei",sans-serif;color:#F4EFE8;background:#120c08;border:1px solid rgba(255,255,255,.12);border-radius:18px;padding:10px;max-width:560px;margin:8px auto;box-sizing:border-box;user-select:none;-webkit-user-select:none}'+
'.hc *{box-sizing:border-box}.hc button{font:inherit;color:inherit;cursor:pointer;border:1px solid rgba(255,255,255,.13);background:rgba(255,255,255,.05);border-radius:10px;padding:5px 8px}.hc button:active{transform:scale(.96)}'+
'.hc.hc-on{position:relative;white-space:normal}'+
'.hc-top{display:flex;align-items:center;gap:6px;margin-bottom:8px}.hc-clk{font:800 22px/1 sans-serif;color:#FFE3B0;letter-spacing:.04em}.hc-st{flex:1;font-size:12px;color:rgba(244,239,232,.6)}.hc-top button{font-size:12px;padding:4px 9px;border-radius:99px}'+
'.hc-tks{display:flex;gap:6px;overflow-x:auto;padding-bottom:4px;scrollbar-width:none}.hc-tk{flex:none;width:120px;border-radius:12px;border:1px solid rgba(255,255,255,.12);background:#1c1410;padding:6px 7px;font-size:12px}'+
'.hc-tk .tb{font-weight:800;color:#E6B866}.hc-tk .tb small{display:block;font-weight:400;color:rgba(244,239,232,.55);font-size:10.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.hc-tk .dn{font-size:13px}.hc-tk .pb{height:4px;border-radius:9px;background:rgba(255,255,255,.08);overflow:hidden;margin:3px 0}.hc-tk .pb i{display:block;height:100%;background:#5bd38a}'+
'.hc-tk.hot{border-color:#ff5a3a}.hc-tk.hot .pb i{background:#ff5a3a}.hc-tk.done{opacity:.55}.hc-tk.gone{opacity:.4;text-decoration:line-through}.hc-tk.wait{opacity:.6}.hc-tk .sx{font-size:10.5px;color:rgba(244,239,232,.6)}.hc-tk button{margin-top:4px;width:100%;background:#ff7a3a;border-color:#ff7a3a;color:#fff;font-weight:800;padding:3px}'+
'.hc-tabs{display:flex;gap:5px;overflow-x:auto;margin:8px 0;scrollbar-width:none}.hc-tabs button{flex:none;font-size:12.5px;border-radius:99px}.hc-tabs button.on{background:#ff7a3a;border-color:#ff7a3a;color:#fff}'+
'.hc-pick{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px}.hc-pick button.on{border-color:#E6B866;color:#FFE3B0;background:rgba(230,184,102,.14)}'+
'.hc-mu{font-size:12px;color:rgba(244,239,232,.6);margin:4px 0}'+
'.hc-ing{display:flex;flex-wrap:wrap;align-items:center;gap:5px;padding:6px 0;border-bottom:1px solid rgba(255,255,255,.07)}.hc-ing .nm{flex:1 1 100%;font-size:13px}.hc-ing .nm small{margin-left:6px;color:#ff9a7a;font-size:11px}.hc-ing button{font-size:12px}.hc-ing button.ok{border-color:#5bd38a;color:#5bd38a}.hc-ing button.mid{border-color:#e6b866;color:#e6b866}.hc-ing button.bad{border-color:#ff5a3a;color:#ff7a5a}'+
'.hc-game{border:1px solid rgba(255,255,255,.12);border-radius:14px;padding:8px;background:#1a120d}.hc-game .gt{font-weight:800;color:#FFE3B0}.hc-game .gt small{display:block;font-weight:400;font-size:11.5px;color:rgba(244,239,232,.6)}.hc-game canvas,.hc-cv canvas{display:block;width:100%;height:auto;border-radius:12px;background:radial-gradient(90% 70% at 50% 80%,#2b1d14,#0e0a08)}'+
'.hc-game .gb{display:flex;gap:6px;margin-top:6px}.hc-game .gb button{flex:1;padding:9px 4px;font-weight:800}.hc-game .gb .big{background:linear-gradient(180deg,#3d6fd6,#2a4fa0);border:none;color:#fff;font-size:15px}.hc-game .gb .ok{border-color:#5bd38a;color:#5bd38a}.hc .gr{background:linear-gradient(180deg,#3bb36a,#257a47)!important;border:none!important;color:#fff!important;font-weight:800}'+
'.hc-sd{padding:6px 0;border-bottom:1px solid rgba(255,255,255,.07);width:100%}.hc-sd b{display:block}.hc-sd small{display:block;font-size:11px;color:rgba(244,239,232,.6);margin-bottom:4px}.hc-sd button{margin:0 4px 4px 0;font-size:12px}'+
'.hc-rc{border:1px dashed rgba(230,184,102,.45);border-radius:12px;padding:7px 9px;margin-bottom:6px}.hc-rc b{color:#FFE3B0;font-size:15px}.hc-rc span{margin-left:6px;font-size:11.5px;color:rgba(244,239,232,.6)}.hc-rc .rq{font-size:12.5px}.hc-rc .rq i{font-style:normal}.hc-rc .rq i.ok{color:#5bd38a;text-decoration:line-through}'+
'.hc-g4{display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin:6px 0}.hc-g4 div{padding:5px 6px;border-radius:10px;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.03)}.hc-g4 small{display:block;font-size:10px;color:rgba(244,239,232,.55)}.hc-g4 b{font-size:13px}.hc-g4 i{display:block;height:4px;border-radius:9px;background:rgba(255,255,255,.08);overflow:hidden;margin-top:2px}.hc-g4 em{display:block;height:100%}'+
'.hc-heat{display:grid;grid-template-columns:repeat(4,1fr);gap:5px}.hc-heat button{font-weight:800;padding:7px 0}.hc-heat button.on{border-color:#ff7a3a;color:#FFB36B;background:rgba(255,122,58,.15)}.hc-heat button.h3{background:rgba(255,90,40,.4);color:#fff}'+
'.hc-sub{display:grid;grid-template-columns:1fr 1fr;gap:5px;margin:6px 0}.hc-sub button{font-weight:800;color:rgba(244,239,232,.6)}.hc-sub button.on{color:#FFE3B0;border-color:rgba(230,184,102,.6);background:rgba(230,184,102,.12)}'+
'.hc-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:5px}.hc-grid button{position:relative;padding:6px 2px;font-size:11.5px;line-height:1.3;min-height:50px}.hc-grid button span{display:block;font-size:16px}.hc-grid button.u{border-color:rgba(91,211,138,.55);background:rgba(91,211,138,.1)}.hc-grid button em{position:absolute;right:3px;top:1px;font-style:normal;font-size:10px;color:#5bd38a}.hc-grid button.raw{border-style:dashed}.hc-grid button small{display:block;font-size:9.5px;color:#ff9a7a}'+
'.hc-acts{display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin:7px 0}.hc-acts button{border:none;color:#fff;font-weight:800;padding:10px 2px;border-radius:12px}.hc-acts .b{background:linear-gradient(180deg,#3d6fd6,#2a4fa0)}.hc-acts .o{background:linear-gradient(180deg,#e8692c,#b8461a)}.hc-acts .g{background:linear-gradient(180deg,#7b6a58,#57493c)}'+
'.hc-pass{display:flex;flex-wrap:wrap;gap:5px;align-items:center;font-size:12px;margin-top:6px;padding-top:6px;border-top:1px solid rgba(255,255,255,.08)}.hc-pass b{color:#E6B866}.hc-pass span{padding:2px 7px;border-radius:7px;background:rgba(255,255,255,.07)}.hc-pass span.cool{color:#8ec7ff}.hc-pass em{font-style:normal;color:rgba(244,239,232,.5)}'+
'.hc-tip{min-height:20px;font-size:12px;color:#FFE3B0;margin-top:5px}'+
'.hc-ovl{display:none;padding:4px}.hc-ovl.on{display:block}.hc.hc-end>*:not(.hc-ovl){display:none}'+
'.hc-sum .st{font:800 18px/1.4 sans-serif;color:#FFE3B0;margin-bottom:6px}.hc-sum .sr{display:grid;grid-template-columns:auto 1fr auto;gap:2px 8px;padding:5px 0;border-bottom:1px solid rgba(255,255,255,.07);font-size:13px}.hc-sum .sr b{color:#E6B866}.hc-sum .sr em{font-style:normal;font-weight:800}.hc-sum .sr small{grid-column:1/-1;color:rgba(244,239,232,.6);font-size:11.5px}'+
'.hc-sum .pr{margin:8px 0;font-size:12.5px}.hc-sum label{display:flex;align-items:center;gap:8px;margin-top:5px}.hc-sum input{flex:1;min-width:0;padding:5px 8px;border-radius:8px;border:1px solid rgba(255,255,255,.15);background:rgba(255,255,255,.06);color:#F4EFE8;font:13px inherit}'+
'.hc-sum .out{font-size:12px;padding:8px;border-radius:9px;background:rgba(255,255,255,.05);border:1px dashed rgba(255,255,255,.15);user-select:text;-webkit-user-select:text;word-break:break-all}.hc-sum .bb{display:flex;gap:6px;margin:8px 0}.hc-sum .bb button{flex:1;padding:9px;font-weight:800}.hc-sum .pri{background:#ff7a3a;border-color:#ff7a3a;color:#fff}'+
'.hc-ing.lack .nm{color:#ff9a7a}';
function css(){if(document.getElementById('hc-css'))return;var s=document.createElement('style');s.id='hc-css';s.textContent=CSS;(document.head||document.body).appendChild(s)}
function boot(){css();[].forEach.call(document.querySelectorAll('.hc'),function(el){if(el.__hc)return;var c=parseOrder(el.textContent);if(!c.t.length)return;mount(el,c)})}
window.HouChu={mount:function(el,c){css();return mount(el,c)},parse:parseOrder,boot:boot,recipe:recipe};
boot();if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);

})();
