import { SCENES } from './scenes.js';

// #region LONG DIALOGUES
// [en]: #id|LEVEL|SCENE WHOSE PICTURE AND PEOPLE ARE USED|TITLE, THEN ONE LINE PER SENTENCE
// [vn]: #id|CẤP|CẢNH CHO MƯỢN TRANH VÀ NHÂN VẬT|TÊN, SAU ĐÓ MỖI CÂU MỘT DÒNG
const RAW = `
#dai-goimon|1|quan|Gọi món trong quán
pv|你们好，几个人？|Nǐmen hǎo, jǐ gè rén?|Chào các bạn, mấy người ạ?
nam|两个人。|Liǎng gè rén.|Hai người.
pv|请坐这里。你们想吃什么？|Qǐng zuò zhèlǐ. Nǐmen xiǎng chī shénme?|Mời ngồi đây. Các bạn muốn ăn gì?
lan|我想吃饺子。你呢？|Wǒ xiǎng chī jiǎozi. Nǐ ne?|Tôi muốn ăn há cảo. Còn bạn?
nam|我吃面条儿。|Wǒ chī miàntiáor.|Tôi ăn mì.
pv|好的。喝什么？|Hǎo de. Hē shénme?|Vâng. Uống gì ạ?
lan|我们喝茶。这里的菜贵吗？|Wǒmen hē chá. Zhèlǐ de cài guì ma?|Chúng tôi uống trà. Món ở đây có đắt không?
pv|不贵，很便宜。|Bú guì, hěn piányi.|Không đắt, rất rẻ.
nam|我们再要一个菜吧。这个是什么？|Wǒmen zài yào yí gè cài ba. Zhège shì shénme?|Mình gọi thêm một món đi. Món này là gì?
pv|这是鸡蛋做的，非常好吃。|Zhè shì jīdàn zuò de, fēicháng hǎochī.|Món này làm từ trứng, ngon lắm.
lan|好，我们要这个。多少钱？|Hǎo, wǒmen yào zhège. Duōshao qián?|Được, chúng tôi lấy món này. Bao nhiêu tiền?
pv|五十八块钱。|Wǔshíbā kuài qián.|Năm mươi tám tệ.
nam|给你钱，谢谢！|Gěi nǐ qián, xièxie!|Gửi tiền bạn, cảm ơn!
#dai-phim|1|goi|Hẹn đi xem phim
nam|喂，你好！你在家吗？|Wèi, nǐ hǎo! Nǐ zài jiā ma?|A lô, chào bạn! Bạn có ở nhà không?
lan|我在家。你有什么事吗？|Wǒ zài jiā. Nǐ yǒu shénme shì ma?|Tôi ở nhà. Bạn có việc gì à?
nam|你明天有时间吗？|Nǐ míngtiān yǒu shíjiān ma?|Ngày mai bạn có thời gian không?
lan|明天上午我要上课，下午没事。|Míngtiān shàngwǔ wǒ yào shàngkè, xiàwǔ méishì.|Sáng mai tôi phải đi học, chiều rảnh.
nam|我们去看电影，好不好？|Wǒmen qù kàn diànyǐng, hǎo bù hǎo?|Chúng mình đi xem phim nhé?
lan|好！看什么电影？|Hǎo! Kàn shénme diànyǐng?|Được! Xem phim gì?
nam|中国电影，很好看。我朋友也去看了。|Zhōngguó diànyǐng, hěn hǎokàn. Wǒ péngyou yě qù kàn le.|Phim Trung Quốc, hay lắm. Bạn tôi cũng đi xem rồi.
lan|是几点的电影？|Shì jǐ diǎn de diànyǐng?|Phim mấy giờ?
nam|下午三点的。|Xiàwǔ sān diǎn de.|Ba giờ chiều.
lan|我们怎么去电影院？|Wǒmen zěnme qù diànyǐngyuàn?|Chúng mình đến rạp bằng gì?
nam|坐出租车去吧。|Zuò chūzūchē qù ba.|Đi taxi đi.
lan|好，明天下午两点半见！|Hǎo, míngtiān xiàwǔ liǎng diǎn bàn jiàn!|Được, hai giờ rưỡi chiều mai gặp nhé!
#dai-khambenh|1|vien|Ở phòng khám
bs|你好，请坐。你怎么了？|Nǐ hǎo, qǐng zuò. Nǐ zěnme le?|Chào bạn, mời ngồi. Bạn bị làm sao?
bn|医生，我昨天晚上没有睡觉，今天很冷。|Yīshēng, wǒ zuótiān wǎnshang méiyǒu shuìjiào, jīntiān hěn lěng.|Bác sĩ ơi, tối qua tôi không ngủ, hôm nay thấy rất lạnh.
bs|你吃早饭了吗？|Nǐ chī zǎofàn le ma?|Bạn ăn sáng chưa?
bn|没有，我不想吃东西。|Méiyǒu, wǒ bù xiǎng chī dōngxi.|Chưa, tôi không muốn ăn gì.
bs|喝水了吗？|Hē shuǐ le ma?|Có uống nước không?
bn|我喝了一点儿茶。|Wǒ hē le yìdiǎnr chá.|Tôi uống một chút trà.
bs|你家里有人生病吗？|Nǐ jiālǐ yǒu rén shēngbìng ma?|Nhà bạn có ai ốm không?
bn|有，我弟弟也生病了。|Yǒu, wǒ dìdi yě shēngbìng le.|Có, em trai tôi cũng ốm.
bs|没关系。这个早上吃，那个晚上吃。|Méi guānxi. Zhège zǎoshang chī, nàge wǎnshang chī.|Không sao. Cái này uống buổi sáng, cái kia uống buổi tối.
bn|好的。我今天能去上班吗？|Hǎo de. Wǒ jīntiān néng qù shàngbān ma?|Vâng. Hôm nay tôi đi làm được không?
bs|不能，你要在家休息两天。|Bù néng, nǐ yào zài jiā xiūxi liǎng tiān.|Không được, bạn phải nghỉ ở nhà hai ngày.
bn|谢谢医生，再见！|Xièxie yīshēng, zàijiàn!|Cảm ơn bác sĩ, tạm biệt!
#dai-sanbay|2|ga|Hỏi đường ra sân bay
khach|你好，请问去机场怎么走？|Nǐ hǎo, qǐngwèn qù jīchǎng zěnme zǒu?|Chào anh, cho hỏi ra sân bay đi thế nào?
nv|你可以坐地铁，也可以坐公交车。|Nǐ kěyǐ zuò dìtiě, yě kěyǐ zuò gōngjiāochē.|Bạn có thể đi tàu điện ngầm, cũng có thể đi xe buýt.
khach|哪个快？|Nǎge kuài?|Cái nào nhanh?
nv|地铁快，但是地铁站有点儿远。|Dìtiě kuài, dànshì dìtiě zhàn yǒudiǎnr yuǎn.|Tàu điện ngầm nhanh, nhưng ga hơi xa.
khach|坐公交车要多长时间？|Zuò gōngjiāochē yào duō cháng shíjiān?|Đi xe buýt mất bao lâu?
nv|要一个小时，票也很便宜。|Yào yí gè xiǎoshí, piào yě hěn piányi.|Mất một tiếng, vé cũng rất rẻ.
khach|我坐下午四点的飞机，可以吗？|Wǒ zuò xiàwǔ sì diǎn de fēijī, kěyǐ ma?|Tôi bay lúc bốn giờ chiều, có kịp không?
nv|现在一点半，没问题。|Xiànzài yì diǎn bàn, méi wèntí.|Bây giờ một rưỡi, không vấn đề gì.
khach|太好了！车站就在这里吗？|Tài hǎo le! Chēzhàn jiù zài zhèlǐ ma?|Tốt quá! Bến xe ở ngay đây à?
nv|对，你往前走，车就在门口。|Duì, nǐ wǎng qián zǒu, chē jiù zài ménkǒu.|Đúng, bạn đi thẳng, xe ở ngay cửa.
khach|我知道了，谢谢你帮忙。|Wǒ zhīdào le, xièxie nǐ bāngmáng.|Tôi biết rồi, cảm ơn anh giúp đỡ.
nv|不客气，别忘了你的东西！|Bú kèqi, bié wàng le nǐ de dōngxi!|Không có gì, đừng quên đồ nhé!
#dai-sinhnhat|2|sinhnhat|Đến nhà bạn dự sinh nhật
lan|你来了！快进来，外面冷吗？|Nǐ lái le! Kuài jìnlai, wàimiàn lěng ma?|Bạn đến rồi! Vào nhanh đi, ngoài kia lạnh không?
nam|有点儿冷。生日快乐！这是给你的。|Yǒudiǎnr lěng. Shēngrì kuàilè! Zhè shì gěi nǐ de.|Hơi lạnh. Chúc mừng sinh nhật! Cái này cho bạn.
lan|谢谢！你为什么买这么多东西？|Xièxie! Nǐ wèi shénme mǎi zhème duō dōngxi?|Cảm ơn! Sao bạn mua nhiều đồ thế?
nam|因为今天是你的生日啊。|Yīnwèi jīntiān shì nǐ de shēngrì a.|Vì hôm nay là sinh nhật bạn mà.
lan|你想喝什么？有咖啡，也有红茶。|Nǐ xiǎng hē shénme? Yǒu kāfēi, yě yǒu hóngchá.|Bạn muốn uống gì? Có cà phê, cũng có hồng trà.
nam|我喝红茶吧。你爸爸妈妈呢？|Wǒ hē hóngchá ba. Nǐ bàba māma ne?|Tôi uống hồng trà. Bố mẹ bạn đâu?
lan|他们在做饭。今天有鱼，还有饺子。|Tāmen zài zuòfàn. Jīntiān yǒu yú, hái yǒu jiǎozi.|Bố mẹ tôi đang nấu ăn. Hôm nay có cá, còn có há cảo.
nam|太好了，我最喜欢吃鱼。|Tài hǎo le, wǒ zuì xǐhuan chī yú.|Tuyệt quá, tôi thích ăn cá nhất.
lan|一会儿还有五个朋友要来。|Yíhuìr hái yǒu wǔ gè péngyou yào lái.|Lát nữa còn năm bạn nữa đến.
nam|吃完饭我们做什么？|Chī wán fàn wǒmen zuò shénme?|Ăn xong chúng mình làm gì?
lan|我们一起唱歌，跳舞，怎么样？|Wǒmen yìqǐ chàng gē, tiàowǔ, zěnmeyàng?|Chúng mình cùng hát, nhảy múa, được không?
nam|好，但是我跳舞不太好，你别笑。|Hǎo, dànshì wǒ tiàowǔ bú tài hǎo, nǐ bié xiào.|Được, nhưng tôi nhảy không giỏi lắm, bạn đừng cười nhé.
#dai-nganhang|3|nganhang|Làm thẻ và đổi tiền
khach|您好，我想办一张银行卡。|Nín hǎo, wǒ xiǎng bàn yì zhāng yínhángkǎ.|Chào chị, tôi muốn làm một thẻ ngân hàng.
nv|好的。您带护照了吗？|Hǎo de. Nín dài hùzhào le ma?|Vâng. Anh có mang hộ chiếu không?
khach|带了，给您。|Dài le, gěi nín.|Có mang, gửi chị.
nv|您是留学生吗？|Nín shì liúxuéshēng ma?|Anh là du học sinh à?
khach|不是，我在附近的公司上班。|Bú shì, wǒ zài fùjìn de gōngsī shàngbān.|Không, tôi làm ở công ty gần đây.
nv|请在这里写您的姓名和手机号码。|Qǐng zài zhèlǐ xiě nín de xìngmíng hé shǒujī hàomǎ.|Anh viết họ tên và số điện thoại vào đây.
khach|写完了，您看对不对？|Xiě wán le, nín kàn duì bú duì?|Viết xong rồi, chị xem đúng chưa?
nv|没问题。您还要办别的吗？|Méi wèntí. Nín hái yào bàn biéde ma?|Không vấn đề gì. Anh còn làm gì khác không?
khach|我还想换一些钱。|Wǒ hái xiǎng huàn yìxiē qián.|Tôi còn muốn đổi một ít tiền.
nv|您打算换多少？|Nín dǎsuàn huàn duōshao?|Anh định đổi bao nhiêu?
khach|先换一千块吧。|Xiān huàn yìqiān kuài ba.|Đổi trước một nghìn tệ đi.
nv|好的，请等一会儿，马上就好。|Hǎo de, qǐng děng yíhuìr, mǎshàng jiù hǎo.|Vâng, anh đợi một lát, xong ngay đây.
#dai-leonui|3|nui|Nói chuyện trên đỉnh núi
lan|终于爬上来了，我累极了！|Zhōngyú pá shànglai le, wǒ lèi jí le!|Cuối cùng cũng leo lên tới nơi, tôi mệt quá!
nam|你平时不锻炼，所以才这么累。|Nǐ píngshí bú duànliàn, suǒyǐ cái zhème lèi.|Bình thường bạn không tập luyện nên mới mệt thế.
lan|以后我每个周末都跟你来爬山。|Yǐhòu wǒ měi gè zhōumò dōu gēn nǐ lái pá shān.|Sau này cuối tuần nào tôi cũng đi leo núi với bạn.
nam|真的吗？你别忘记今天说的！|Zhēn de ma? Nǐ bié wàngjì jīntiān shuō de!|Thật không? Đừng quên lời hôm nay nhé!
lan|当然不会。你看，那条河多漂亮啊！|Dāngrán bú huì. Nǐ kàn, nà tiáo hé duō piàoliang a!|Tất nhiên là không. Nhìn kìa, con sông kia đẹp quá!
nam|春天的时候，山上都是花，更好看。|Chūntiān de shíhou, shān shàng dōu shì huā, gèng hǎokàn.|Mùa xuân trên núi toàn hoa, còn đẹp hơn.
lan|那我们明年春天再来一次。|Nà wǒmen míngnián chūntiān zài lái yí cì.|Vậy mùa xuân năm sau chúng mình lại đến.
nam|好啊。你饿不饿？我带了面包和香蕉。|Hǎo a. Nǐ è bú è? Wǒ dài le miànbāo hé xiāngjiāo.|Được. Bạn đói không? Tôi có mang bánh mì và chuối.
lan|太好了！我只带了水。|Tài hǎo le! Wǒ zhǐ dài le shuǐ.|Tốt quá! Tôi chỉ mang nước.
nam|没关系，我们一起吃。|Méi guānxi, wǒmen yìqǐ chī.|Không sao, chúng mình cùng ăn.
lan|吃完以后，我们拍照吧。|Chī wán yǐhòu, wǒmen pāizhào ba.|Ăn xong chúng mình chụp ảnh nhé.
nam|好，然后早一点儿回家，晚上山上很冷。|Hǎo, ránhòu zǎo yìdiǎnr huí jiā, wǎnshang shān shàng hěn lěng.|Được, sau đó về nhà sớm một chút, buổi tối trên núi lạnh lắm.
#dai-hop|3|hop|Chuẩn bị cuộc họp
a|你看到经理发的邮件了吗？|Nǐ kàn dào jīnglǐ fā de yóujiàn le ma?|Bạn thấy email giám đốc gửi chưa?
b|还没看，里面说什么？|Hái méi kàn, lǐmiàn shuō shénme?|Chưa xem, trong đó nói gì?
a|他要求我们明天上午开会。|Tā yāoqiú wǒmen míngtiān shàngwǔ kāihuì.|Anh ấy yêu cầu sáng mai chúng ta họp.
b|为什么这么突然？|Wèi shénme zhème tūrán?|Sao đột ngột vậy?
a|因为有重要的客人后天就要来了。|Yīnwèi yǒu zhòngyào de kèrén hòutiān jiù yào lái le.|Vì ngày kia có khách quan trọng đến rồi.
b|我们需要准备什么？|Wǒmen xūyào zhǔnbèi shénme?|Chúng ta cần chuẩn bị gì?
a|你准备照片，我准备名单。|Nǐ zhǔnbèi zhàopiàn, wǒ zhǔnbèi míngdān.|Bạn chuẩn bị ảnh, tôi chuẩn bị danh sách.
b|好。会议在哪儿开？|Hǎo. Huìyì zài nǎr kāi?|Được. Họp ở đâu?
a|在二层的办公室，九点开始。|Zài èr céng de bàngōngshì, jiǔ diǎn kāishǐ.|Ở văn phòng tầng hai, chín giờ bắt đầu.
b|知道了，我不会迟到的。|Zhīdào le, wǒ bú huì chídào de.|Biết rồi, tôi sẽ không đến muộn đâu.
a|对了，开会的时候别忘了关机。|Duì le, kāihuì de shíhou bié wàng le guānjī.|À, khi họp đừng quên tắt máy.
b|放心吧，我一定不会忘。|Fàngxīn ba, wǒ yídìng bú huì wàng.|Yên tâm, tôi nhất định không quên.
#dai-dungmay|4|xuong|Tìm nguyên nhân máy dừng
cn|你好，生产线突然停机了。|Nǐ hǎo, shēngchǎnxiàn tūrán tíngjī le.|Chào anh, dây chuyền đột nhiên dừng máy.
kt|什么时候开始的？|Shénme shíhou kāishǐ de?|Bắt đầu từ khi nào?
cn|十分钟以前。触摸屏上有报警。|Shí fēnzhōng yǐqián. Chùmōpíng shàng yǒu bàojǐng.|Mười phút trước. Trên màn hình có báo lỗi.
kt|报警说什么？|Bàojǐng shuō shénme?|Báo lỗi nói gì?
cn|说气压太小。|Shuō qìyā tài xiǎo.|Nói áp suất khí quá nhỏ.
kt|空压机在运行吗？|Kōngyājī zài yùnxíng ma?|Máy nén khí có đang chạy không?
cn|在运行，声音也没有问题。|Zài yùnxíng, shēngyīn yě méiyǒu wèntí.|Đang chạy, tiếng cũng không có vấn đề gì.
kt|那可能是漏气了。我们检查一下气管。|Nà kěnéng shì lòuqì le. Wǒmen jiǎnchá yíxià qìguǎn.|Vậy có thể bị rò khí. Chúng ta kiểm tra ống khí xem.
cn|你听，这个接头有声音。|Nǐ tīng, zhège jiētóu yǒu shēngyīn.|Nghe này, đầu nối này có tiếng.
kt|对，就是这里。请把扳手给我。|Duì, jiù shì zhèlǐ. Qǐng bǎ bānshou gěi wǒ.|Đúng, chính là chỗ này. Đưa tôi cái cờ lê.
cn|给你。要不要先关电源？|Gěi nǐ. Yào bú yào xiān guān diànyuán?|Đây ạ. Có cần tắt nguồn trước không?
kt|要。先按急停，再断开气管。|Yào. Xiān àn jítíng, zài duànkāi qìguǎn.|Cần. Bấm dừng khẩn cấp trước, rồi ngắt ống khí.
cn|新的接头在哪儿？|Xīn de jiētóu zài nǎr?|Đầu nối mới ở đâu ạ?
kt|在备件箱子里。换好以后，再启动机器。|Zài bèijiàn xiāngzi lǐ. Huàn hǎo yǐhòu, zài qǐdòng jīqì.|Ở trong hộp phụ tùng. Thay xong rồi mới khởi động máy.
#dai-chaythu|4|tudien|Chạy thử sau khi đấu dây
moi|电线都接好了，请你检查一下。|Diànxiàn dōu jiē hǎo le, qǐng nǐ jiǎnchá yíxià.|Dây đấu xong hết rồi, anh kiểm tra giúp em.
kt|好，我先看图纸。地线接了吗？|Hǎo, wǒ xiān kàn túzhǐ. Dìxiàn jiē le ma?|Được, anh xem bản vẽ trước. Dây tiếp đất nối chưa?
moi|接了，在这个端子上。|Jiē le, zài zhège duānzǐ shàng.|Nối rồi, ở cầu đấu này ạ.
kt|很好。这个螺丝有点儿松，要拧紧。|Hěn hǎo. Zhège luósī yǒudiǎnr sōng, yào nǐng jǐn.|Tốt. Con ốc này hơi lỏng, phải vặn chặt.
moi|对不起，我马上拧。|Duìbuqǐ, wǒ mǎshàng nǐng.|Xin lỗi, em vặn ngay.
kt|没关系，接线的时候一定要小心。|Méi guānxi, jiēxiàn de shíhou yídìng yào xiǎoxīn.|Không sao, khi đấu dây nhất định phải cẩn thận.
moi|现在可以打开电源了吗？|Xiànzài kěyǐ dǎkāi diànyuán le ma?|Bây giờ bật nguồn được chưa ạ?
kt|等一下，先用万用表检查有没有短路。|Děng yíxià, xiān yòng wànyòngbiǎo jiǎnchá yǒu méiyǒu duǎnlù.|Đợi đã, dùng đồng hồ vạn năng kiểm tra có ngắn mạch không trước.
moi|测量完了，没有短路。|Cèliáng wán le, méiyǒu duǎnlù.|Đo xong rồi, không bị ngắn mạch.
kt|好，打开断路器，看指示灯。|Hǎo, dǎkāi duànlùqì, kàn zhǐshìdēng.|Được, bật aptomat, xem đèn báo.
moi|控制器的指示灯是绿色的。|Kòngzhìqì de zhǐshìdēng shì lǜsè de.|Đèn báo của bộ điều khiển màu xanh ạ.
kt|太好了。下载程序，先用手动测试电机。|Tài hǎo le. Xiàzài chéngxù, xiān yòng shǒudòng cèshì diànjī.|Tốt lắm. Nạp chương trình, thử động cơ bằng chế độ tay trước.
moi|电机反转了，怎么办？|Diànjī fǎnzhuàn le, zěnme bàn?|Động cơ quay nghịch rồi, làm sao đây ạ?
kt|先断电，然后换一下两条火线的位置。|Xiān duàndiàn, ránhòu huàn yíxià liǎng tiáo huǒxiàn de wèizhì.|Cắt điện trước, rồi đổi vị trí hai dây pha.
#dai-khoaso|5|doichieu|Ngày khoá sổ
a|今天是三十号，我们要结账了。|Jīntiān shì sānshí hào, wǒmen yào jiézhàng le.|Hôm nay là ngày ba mươi, chúng ta phải khoá sổ rồi.
b|我知道，所以今天可能要加班。|Wǒ zhīdào, suǒyǐ jīntiān kěnéng yào jiābān.|Tôi biết, nên hôm nay có thể phải tăng ca.
a|收入都记账了吗？|Shōurù dōu jìzhàng le ma?|Các khoản thu ghi sổ hết chưa?
b|都记了，但是支出还差三张发票。|Dōu jì le, dànshì zhīchū hái chà sān zhāng fāpiào.|Ghi hết rồi, nhưng khoản chi còn thiếu ba tờ hoá đơn.
a|是哪个部门的？|Shì nǎge bùmén de?|Của phòng nào?
b|是采购部门的。我昨天给他们打电话了。|Shì cǎigòu bùmén de. Wǒ zuótiān gěi tāmen dǎ diànhuà le.|Của bộ phận thu mua. Hôm qua tôi gọi cho họ rồi.
a|他们怎么说？|Tāmen zěnme shuō?|Họ nói sao?
b|他们说供应商明天才能开发票。|Tāmen shuō gōngyìngshāng míngtiān cái néng kāi fāpiào.|Họ nói mai nhà cung cấp mới xuất hoá đơn được.
a|那我们先做别的。银行的余额对吗？|Nà wǒmen xiān zuò biéde. Yínháng de yú'é duì ma?|Vậy làm việc khác trước. Số dư ngân hàng khớp không?
b|对，跟我们的账一样。|Duì, gēn wǒmen de zhàng yíyàng.|Khớp, giống sổ của mình.
a|仓库盘点完了吗？|Cāngkù pándiǎn wán le ma?|Kho kiểm kê xong chưa?
b|盘点完了，库存比上个月少。|Pándiǎn wán le, kùcún bǐ shàng gè yuè shǎo.|Xong rồi, tồn kho ít hơn tháng trước.
a|好，你把报表打印出来，我给经理审核。|Hǎo, nǐ bǎ bàobiǎo dǎyìn chūlai, wǒ gěi jīnglǐ shěnhé.|Được, bạn in báo cáo ra, tôi đưa giám đốc duyệt.
b|没问题，半个小时以后给你。|Méi wèntí, bàn gè xiǎoshí yǐhòu gěi nǐ.|Không vấn đề gì, nửa tiếng nữa đưa bạn.
#dai-luong|5|baoxiao|Hỏi về tiền lương
nv|你好，我想问一下我的工资。|Nǐ hǎo, wǒ xiǎng wèn yíxià wǒ de gōngzī.|Chào chị, tôi muốn hỏi về lương của tôi.
kt|好的，你在哪个部门？|Hǎo de, nǐ zài nǎge bùmén?|Vâng, anh ở phòng nào?
nv|我在销售部门。这个月的工资好像少了。|Wǒ zài xiāoshòu bùmén. Zhège yuè de gōngzī hǎoxiàng shǎo le.|Tôi ở bộ phận bán hàng. Lương tháng này hình như bị thiếu.
kt|我看一下考勤。这个月你请假了，对吗？|Wǒ kàn yíxià kǎoqín. Zhège yuè nǐ qǐngjià le, duì ma?|Để tôi xem chấm công. Tháng này anh có xin nghỉ, đúng không?
nv|对，我生病了，请假两天。|Duì, wǒ shēngbìng le, qǐngjià liǎng tiān.|Đúng, tôi ốm, nghỉ hai ngày.
kt|所以扣了两天的工资。|Suǒyǐ kòu le liǎng tiān de gōngzī.|Vì vậy bị trừ hai ngày lương.
nv|明白了。那加班费呢？|Míngbai le. Nà jiābānfèi ne?|Tôi hiểu rồi. Thế còn tiền tăng ca?
kt|加班费在这里，一共六百块。|Jiābānfèi zài zhèlǐ, yígòng liùbǎi kuài.|Tiền tăng ca ở đây, tổng cộng sáu trăm tệ.
nv|奖金什么时候发？|Jiǎngjīn shénme shíhou fā?|Khi nào phát tiền thưởng?
kt|奖金年底才发。|Jiǎngjīn niándǐ cái fā.|Cuối năm mới phát thưởng.
nv|所得税也是公司缴吗？|Suǒdéshuì yě shì gōngsī jiǎo ma?|Thuế thu nhập cũng do công ty nộp à?
kt|是的，公司从工资里扣，然后去税务局缴。|Shì de, gōngsī cóng gōngzī lǐ kòu, ránhòu qù shuìwùjú jiǎo.|Vâng, công ty trừ từ lương rồi nộp cho cục thuế.
nv|清楚了，谢谢你！|Qīngchu le, xièxie nǐ!|Rõ rồi, cảm ơn chị!
kt|不客气，有问题再来找我。|Bú kèqi, yǒu wèntí zài lái zhǎo wǒ.|Không có gì, có vấn đề cứ đến tìm tôi.
`;
export const TALKS = RAW.trim().split('\n#').map((block) => {
  const [head, ...rows] = block.replace(/^#/, '').split('\n'), [id, level, from, title] = head.split('|');
  const scene = SCENES.find((s) => s.id === from), name = Object.fromEntries(scene.lines);
  return { id, level: Number(level), title, art: scene.art, lines: rows.map((r) => { const [who, ...rest] = r.split('|'); return [who, name[who], ...rest]; }) };
});
// #endregion
