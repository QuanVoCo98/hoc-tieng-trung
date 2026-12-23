import { WORDS } from './words.js';
import like from './like.js';
import { shuffle } from './quiz.js';
import { fresh, known } from './srs.js';

// #region CONFUSABLE WORDS
// [en]: WORDS IN ONE GROUP ARE NEVER OFFERED TOGETHER AS ANSWERS
// [vn]: CÁC TỪ TRONG MỘT NHÓM KHÔNG XUẤT HIỆN CÙNG NHAU TRONG ĐÁP ÁN
const LIKE = ['雨 下雨', '睡 睡觉 休息', '电话 手机 喂 打电话', '饭 吃 米饭 做饭 面条儿 菜 好吃 午饭 早饭 晚饭', '水 喝 杯子 茶 牛奶', '人 他 她 朋友 他们 学生 老师 先生 弟弟 妹妹 孩子 小朋友 认识', '车 出租车 开车', '点 时间 半 小时 分钟 分 时候', '今天 星期 天 日 号', '说 说话 叫 读', '书 书店 看 看见 读书', '钱 块 元 买 便宜 卖', '好 可以 对', '高兴 喜欢 爱 好吃 好玩儿', '听 听见', '天气 中午 早上 上午 早 热', '歌 唱 好听', '商店 店 超市', '学 学习 读书 上学 上课 课', '汉语 中文 汉字 字', '在 正在', '病 生病 看病', '家 家人 这里', '好看 漂亮 好听', '些 一些 有些 有的 一点儿 有点儿 有', '你 您', '很 非常 太 真', '和 也 都', '还 再', '国 中国', '个 件 口 只 本', '做 工作 上班 事', '问 问题 请问', '请 请问', '我们 他们 她们 它们 你们 大家 们', '大学 学校 中学 小学', '想 要 能 会 可以', '不 没有 不要', '什么 哪 怎么 怎么样 吗', '起床 早上', '去 到 来 回', '外 外边', '边 这边 那边', '东西 商店', '女 她 女士', '男 他 先生', '见 看见 再见', '没事 没关系 不客气', '穿 衣服', '里 外 上 下', '照相 拍照 照 相机 照片', '经常 常 常常 总 总是 有时 一直', '饭馆 饭店 酒店 宾馆', '但是 但 可是', '高兴 开心 快乐', '一起 一块儿 跟', '或 或者 还是', '洗手间 卫生间', '忘 忘记 丢 不见', '帮 帮忙 帮助 服务', '认为 以为 觉得 相信', '知道 懂 明白 懂得 了解 清楚', '认识 认得', '选 选择 决定', '应该 该 得 必须 需要 要 要求 想 不用', '得 的 地 着 过 了', '得 得到 受到 收到 收 受', '可以 能 行 可 可能 不行 对 好', '最近 刚才 刚 刚刚 现在', '房间 屋子 房子 家 室', '汽车 车 辆 公交车 打车 出租车', '街 路 马路 路边 路口 路上', '老人 大人 爷爷 奶奶 阿姨 叔叔', '男人 男生 男孩儿 男 丈夫 先生 爱人', '女人 女生 女孩儿 女 妻子 女士 爱人', '孩子 小孩儿 小朋友 男孩儿 女孩儿 儿子 女儿', '城市 市 外地', '国家 外国 国', '怕 害怕 担心', '难过 哭 生气', '着急 急 快', '快要 马上 就 突然', '做 干 办 工作', '办法 方法', '会议 开会 会', '节日 过节 假期 放假 休假 请假 过年 新年 周末', '角 毛 元 块 分', '公斤 斤 米', '锻炼 运动 体育 跑步', '比赛 运动会 体育馆 球场', '聊 聊天儿 说话 说 讲 对话', '新闻 报纸 节目', '遇到 遇见 见 见面 看见', '留学 留学生 出国', '变 变成 变化 发展', '练 练习 复习 学习 作业', '笔记 笔记本 本子 课本', '词典 字典 词 字', '句子 句 课文', '语言 外语 汉语 中文', '问题 难题 题', '所以 因为 为了 为', '虽然 如果 的话 只要', '然后 后来 以后 最后 终于', '以前 过去 小时候 前年 去年', '更 极 挺 特别 最 比较 非常 很 太 真', '几乎 差不多 大概', '一定 当然', '只 只是 只能 只有', '其实 好像 看来', '不但 而且 又', '关于 有关 根据', '向 往 从 离', '不同 一样 一般', '重要 主要', '常见 常用 有用 有名', '怎样 怎么 怎么样 怎么办 什么', '其他 别的 别人', '好多 多 大家', '以上 上 上面', '以下 下 下面', '以外 除了 外 外面 外边', '里 里面 中 中间', '旁边 身边 附近 近 边', '前 前面 面前', '后 后面', '起 起来 起床', '经过 过 过去', '地方 地点 地图 到处', '蓝 黄色 红色 白色 黑色 绿色 颜色', '胖 瘦 高 矮 长 短', '旧 老 坏', '安静 安全', '冰 冷 冬天 雪', '健康 舒服 身体', '盘子 碗 饭', '上来 上去 上', '下来 下去 下', '进 进来 进去', '出 出来 出去 出门 离开 走 出发', '回来 回去 回', '过来 过去 来 去', '走 走路', '跑 跑步', '游 游泳', '跳 跳舞', '球 篮球 足球 网球 羽毛球 球场 踢 打', '考 考试', '票 机票 门票 检票', '意思 有意思 没意思', '爱好 兴趣 感兴趣 喜欢 喜爱 爱', '没意思 有意思 好玩儿', '错 不错 坏', '已经 了 过', '时 时候 时间 小时 时', '周 星期 周末', '次 遍', '一会儿 半天 久 好久 不久', '啊 吧 呢 吗', '让 给 被 把 叫', '那么 那样 这么 这样', '告诉 介绍 说', '姓 姓名 名字 名 名单 名人', '不好意思 对不起', '准备 打算 开始', '打开 开 开机', '关机 关 开机', '上网 网上 网站', '事情 事', '送 礼物 给 拿 带', '医生 医院 药 药店 病人', '感冒 发烧 病 生病', '住院 出院 医院', '刷 牙刷 牙 洗', '春天 夏天 秋天 冬天 季 季节 四季 花 开花', '风 刮', '草 草地', '动物 动物园 大熊猫', '骑 自行车 马', '东方 东', '西方 西', '南方 南', '北方 北', '宾馆 行李', '银行 银行卡 信用卡 卡 钱', '校园 学校 校长', '班级 年级 班', '初中 高中 中学 小学', '放学 下课 开学', '邮件 邮箱 信 封 发', '游戏 玩', '号码 号 电话', '音乐 歌 听 耳机', '公园 花园 园', '欢迎 做客 客人', '同事 同学 同意', '夫妻 结婚 爱人', '打扫 扫 干净', '空调 凉快', '灯 电 电梯', '楼 楼梯 层 电梯', '饮料 矿泉水 喝 渴 水', '酒 啤酒', '鸡 鸡蛋', '好吃 甜 新鲜 尝', '请客 请', '外卖 点', '红茶 绿茶 茶 奶茶', '衬衫 上衣 大衣 衣服 雨衣', '裤子 短裤', '鞋 双', '伞 雨衣 雨', '沙发 椅子', '声音 声 听', '长 年级', '电压 气压 压力 压力', '电流 交流电 直流电 电源 电', '电线 电缆 火线 零线 地线', '开关 断路器 按钮 插座', '接触器 继电器', '按 按钮', '急停 停止 停机', '启动 开机 运行', '复位 回原点 原点', '正转 反转 转', '转速 速度 频率', '加速 减速 减速机 快 慢', '测量 检测 测试 检查 查', '修 维护 更换 换 修改', '改变 变 修改 调整 设置', '控制 控制器 操作', '编程 程序', '断开 断电 断线 停电 关', '接地 地线', '触电 短路', '故障 报警 问题', '设备 机器 台', '皮带 传送带', '生产 生产线 产品 产量', '技术员 工程师', '过热 温度 热', '过载 过热', '危险 安全', '下载 输入 输出', '距离 位置', '电机 伺服电机', '计时器 计数器 时间', '传感器 光电开关 接近开关 限位开关', '螺丝 零件 备件', '吸盘 真空', '会计 财务 出纳', '账 账户 科目', '记账 结账 对账 报销', '签字 签 盖章', '发票 收据 凭证 单据', '金额 总数 数量 余额', '收入 收款 利润', '支出 费用 付款 成本', '现金 零钱 钱', '存款 取款 贷款', '利息 利率', '汇率 税率', '人民币 美元 越南盾 元 块', '工资 奖金 补贴 加班费', '税 增值税 所得税 税率', '报税 缴 退税', '采购 买 销售 卖', '供应商 客户', '价格 单价 报价 折扣 贵 便宜', '仓库 库存 商品 材料', '入库 出库', '退货 退税 送货', '资产 固定资产', '负债 欠 应付账款 应收账款', '投资 股东', '报表 表格 利润表 资产负债表', '借方 贷方', '月底 年底', '算 计算 计算器', '平均 总数', '准 对', '增加 减少 加', '负责 审核', '员工 员', '到期 日期 日'].concat(like);
const IN = new Map();
LIKE.forEach((g, i) => { for (const z of g.split(' ')) IN.has(z) ? IN.get(z).add(i) : IN.set(z, new Set([i])); });
const alike = (a, b) => [...(IN.get(a) ?? [])].some((i) => IN.get(b)?.has(i));
const senses = (vi) => vi.replace(/\([^)]*\)/g, '').split(',').map((s) => s.trim());
const clash = (a, b) => a.zh === b.zh || (image(a) && image(a) === image(b)) || a.py === b.py || alike(a.zh, b.zh) || senses(a.vi).some((s) => senses(b.vi).includes(s));
export const clashes = (w, list) => list.some((x) => clash(w, x));
// #endregion

// #region QUESTIONS
export const image = (w) => (w.pic && w.pic[0] !== '@' ? `emo/${w.pic.toLowerCase().replaceAll(' ', '-')}.svg` : '');
export const others = (w, n, ok = () => true) => {
  const out = [];
  for (const near of [(y) => y.topic === w.topic, (y) => y.level === w.level]) {
    if (out.length < n) for (const x of shuffle(WORDS.filter(near))) if (out.length < n && ok(x) && !clashes(x, [w, ...out])) out.push(x);
  }
  return out;
};
// [en]: mean = READ, hear = LISTEN, pick = CHOOSE PICTURE, zh = RECALL THE CHARACTER, gap = FILL THE SENTENCE
// [vn]: mean = ĐỌC, hear = NGHE, pick = CHỌN HÌNH, zh = NHỚ MẶT CHỮ, gap = ĐIỀN VÀO CÂU
export const ask = (w, kind) => ({ w, kind, opts: shuffle([w, ...others(w, 3, kind === 'pick' ? image : undefined)]) });
export const kindFor = (w, reps, voice) => {
  const list = [image(w) ? 'pick' : 'mean', voice ? 'hear' : 'mean', 'zh', 'gap'];
  return list[reps % list.length];
};
// #endregion

// #region ROUND
// [en]: SHOW A NEW WORD, ASK IT TWO OR THREE STEPS LATER, OLD WORDS IN BETWEEN
// [vn]: GIỚI THIỆU TỪ MỚI, HỎI LẠI SAU HAI BA BƯỚC, XEN TỪ CŨ Ở GIỮA
export const round = (p, old, add, voice) => {
  const test = (w) => ask(w, kindFor(w, p.words[w.key]?.[3] ?? 0, voice));
  const rest = old.map(test), out = [];
  add.forEach((w, i) => {
    out.push({ w, kind: 'card' });
    if (i) out.push(test(add[i - 1]));
    out.push(...rest.splice(0, 2));
  });
  if (add.length) out.push(test(add.at(-1)));
  return [...out, ...rest];
};
// #endregion

// #region GAME WORDS
// [en]: ABOUT 70% LEARNED WORDS AND 30% NEXT NEW WORDS
// [vn]: KHOẢNG 70% TỪ ĐÃ HỌC VÀ 30% TỪ MỚI KẾ TIẾP
// [en]: ADMIN FREE PLAY (only): THE CHOSEN WORDS FIRST, OTHERS JUST FILL UP
// [vn]: ADMIN CHƠI TỰ DO (only): TỪ ĐÃ CHỌN TRƯỚC, THIẾU MỚI LẤY TỪ KHÁC
export const gameWords = (p, n) => {
  if (p.only) return [...shuffle(known(p)), ...shuffle(fresh(p))].slice(0, n);
  const old = shuffle(known(p)), add = shuffle(fresh(p).slice(0, Math.max(10, n - old.length)));
  const take = Math.min(old.length, Math.max(Math.ceil(n * 0.7), n - add.length));
  return shuffle([...old.slice(0, take), ...add.slice(0, n - take)]);
};
// #endregion

// #region SENTENCE ORDER
// [en]: CUT A SENTENCE INTO THE FEWEST KNOWN WORDS. SENTENCES WITH A COMMA ARE SKIPPED
// [vn]: CẮT CÂU THÀNH ÍT TỪ ĐÃ BIẾT NHẤT. CÂU CÓ DẤU PHẨY THÌ BỎ QUA
const LIST = new Set(['没', ...WORDS.map((w) => w.zh)]);
export const tiles = (ex) => {
  const t = ex.replace(/[。？！]$/, ''), best = [[]];
  for (let i = 0; i < t.length; i++) if (best[i]) for (let k = 1; k < 6; k++) {
    const s = t.slice(i, i + k);
    if (LIST.has(s) && !(best[i + k]?.length <= best[i].length + 1)) best[i + k] = [...best[i], s];
  }
  return best[t.length] ?? [];
};
// [en]: "今天我..." AND "我今天..." ARE BOTH RIGHT
// [vn]: "今天我..." VÀ "我今天..." ĐỀU ĐÚNG
const TIME = new Set('今天 明天 昨天 后天 前天 现在 早上 晚上 上午 中午 下午 今年 明年 去年 后年 前年 周末 最近 平时 以前'.split(' '));
const order = ([a, b, ...rest]) => (TIME.has(b) ? [b, a, ...rest] : [a, b, ...rest]).join('');
export const sameOrder = (a, b) => order(a) === order(b);
// #endregion
