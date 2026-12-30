// Service worker viết tay. tools/post-export.mjs điền phiên bản và danh sách file khi build.
// Đổi phiên bản là đổi nội dung file này, nhờ vậy trình duyệt mới biết có bản mới.
self.VERSION = '204a4491c37c';
const FILES = [["_expo/static/css/global-c83dc54f87fc8217a7f27a2a802c5e5a.css",true],["_expo/static/js/web/entry-9fbefc5ed216683618c800ce73c8a32f.js",true],["apple-touch-icon.png",false],["assets/assets/audio/an01.809ee2737acd20955a9737ef138f122a.mp3",true],["assets/assets/audio/an02.f3ba82501e754a05f5a2bb914f51f596.mp3",true],["assets/assets/audio/an03.81af2be97091058ad559e0a1ef39e4c9.mp3",true],["assets/assets/audio/an04.83b5d8979ab185bbfbad3640d2480310.mp3",true],["assets/assets/audio/an05.434edbcc38fe799e7f649d51511ca219.mp3",true],["assets/assets/audio/an06.e98ad03198dadfe5a2df81b8ad867070.mp3",true],["assets/assets/audio/an07.369c9fea74e9508fe32025e5ea9505b3.mp3",true],["assets/assets/audio/an08.36658d03c2c09ccba139c1cecd481b14.mp3",true],["assets/assets/audio/an09.9c3917436a3d0c1d2fbee87065a02f3a.mp3",true],["assets/assets/audio/an10.853139fa3a46a00636ee80ce9171d45c.mp3",true],["assets/assets/audio/an11.2868ec514d74a2f37684620a776eb5c1.mp3",true],["assets/assets/audio/an12.4c91da5d1a35d05d341c374c93916bc7.mp3",true],["assets/assets/audio/an13.bc4afd05dab16caa6b35cdd536d313be.mp3",true],["assets/assets/audio/an14.ab66acd5bf685e87e2cae91dbf57850c.mp3",true],["assets/assets/audio/an15.cd2df749c3d3142ce42862414d28a7d5.mp3",true],["assets/assets/audio/an16.bf54c27b4cf451015c86bc7e95788ee8.mp3",true],["assets/assets/audio/an17.7cd88bd3437aecf5bf611407833f2307.mp3",true],["assets/assets/audio/an18.d170daa9a2ee35922a93a6abc456c762.mp3",true],["assets/assets/audio/cb01.4d21c6811998bf2a198bf4402a854742.mp3",true],["assets/assets/audio/cb02.6690c3f36999d6869a86396e839510d9.mp3",true],["assets/assets/audio/cb03.b6d9a56bcb63bbe79275a06947d65a37.mp3",true],["assets/assets/audio/cb04.e2b1c164a02a097a63e47aa2e1b2da08.mp3",true],["assets/assets/audio/cb05.57c7aed3c6dbe18177a52e99d2c11c65.mp3",true],["assets/assets/audio/cb06.9419e9b661d1097f59773bf13cf35958.mp3",true],["assets/assets/audio/cb07.7d2ef80061e01c8d7f8817cf450246c0.mp3",true],["assets/assets/audio/cb08.c7503a815027ae99116fab4af8e633ac.mp3",true],["assets/assets/audio/cb09.ad89d66d13bcbfb7856701e782bcb159.mp3",true],["assets/assets/audio/cb10.ca9618f6ecd2f72a1dcea07cd26815d6.mp3",true],["assets/assets/audio/cb11.80a339e1c5db15f0b8e9ae452a08c4fc.mp3",true],["assets/assets/audio/cb12.1eebfec420e881a0b5685d7853d219ec.mp3",true],["assets/assets/audio/cb13.6d3fc150f4406f59630f30d68448caaf.mp3",true],["assets/assets/audio/cb14.252c5f8f32a007d5e4d078bf6b6b9b7a.mp3",true],["assets/assets/audio/cb15.c06d77a9844175065edfc1cb207faba7.mp3",true],["assets/assets/audio/cb16.3a1468514888d2bfc388311e81bad8a0.mp3",true],["assets/assets/audio/dl01.6c6b75c5d6c22139122a52cf7e989330.mp3",true],["assets/assets/audio/dl02.5ce0396e32b7acdab5f4a85f58b29c2a.mp3",true],["assets/assets/audio/dl03.c39cb30a39270b9ba7d1372e4a6b37c3.mp3",true],["assets/assets/audio/dl04.701d96d0d11f0e81fb1fabe50644778a.mp3",true],["assets/assets/audio/dl05.ef5a6d5b37e9f20602c89a7bb59704c1.mp3",true],["assets/assets/audio/dl06.6751abce269ad04a56c30f4e5fbfcedd.mp3",true],["assets/assets/audio/dl07.c860ab6a92b7bcd26f87183d37c9401a.mp3",true],["assets/assets/audio/dl08.c0e5b26de8fdf38302cbff9d4c15b3ea.mp3",true],["assets/assets/audio/dl09.e18bfcb79a114ba8f41e89069e9aefc6.mp3",true],["assets/assets/audio/dl10.b05c1654ddbc82ed473862dc8f166ffc.mp3",true],["assets/assets/audio/dl11.165dda56bbc90bd00e6b0cc71358518d.mp3",true],["assets/assets/audio/dl12.8208e25a9de1c2c22a06a4fd42a86bf5.mp3",true],["assets/assets/audio/hn01.02b4a4125a20be49a43acb78ddfd27fd.mp3",true],["assets/assets/audio/hn02.75d5fcefc77e11c5e32c20d5cca333e9.mp3",true],["assets/assets/audio/hn03.3a9830aa9d042798d19215c9d153a9d9.mp3",true],["assets/assets/audio/hn04.8406ce58211f0e3a677d5646ffe5d24e.mp3",true],["assets/assets/audio/hn05.4990e8ad4a6c5e7835685f7e347c9e4a.mp3",true],["assets/assets/audio/hn06.c4706a11e2a016838f66b07d2b19aabc.mp3",true],["assets/assets/audio/hn07.5465b0ee1b505897a0788367a28c710c.mp3",true],["assets/assets/audio/hn08.f27b03cb89bc32191cdce00acad6585d.mp3",true],["assets/assets/audio/hn09.ea3c93dad95c44d53f0e7f3e412c5933.mp3",true],["assets/assets/audio/hn10.2020504045d60f5d79355fa8b1b83573.mp3",true],["assets/assets/audio/kb01.b2f753fc7065821181d455f1c0f46c30.mp3",true],["assets/assets/audio/kb02.70417a574824e09d7ac22ae6b9a86677.mp3",true],["assets/assets/audio/kb03.2ae5fd6b63868bd0adb02c1f27951481.mp3",true],["assets/assets/audio/kb04.8fddc2492ab94e056b1e9b63cfd3e119.mp3",true],["assets/assets/audio/kb05.af9e3c064a48e3e9d67be515a983de44.mp3",true],["assets/assets/audio/kb06.9283198bfb174cad92f389adcbf65004.mp3",true],["assets/assets/audio/kb07.50a0d780caef7011ac41463f4952781d.mp3",true],["assets/assets/audio/kb08.b8c93e02e4d3a677c3e094bf6103f3f5.mp3",true],["assets/assets/audio/kb09.7c11e7c0277008bbb9fb41ca93f70487.mp3",true],["assets/assets/audio/kb10.e5d03e5ca2b805e700194bd6ec531595.mp3",true],["assets/assets/audio/kb11.da117f01f09b2748dcbf85862c11c127.mp3",true],["assets/assets/audio/kc01.d1454ca895ab7a800a09a21d9655f87d.mp3",true],["assets/assets/audio/kc02.a536e36c79712255013d42d95612521a.mp3",true],["assets/assets/audio/kc03.2a842bd60c6bdd36a55f7382e63eecbb.mp3",true],["assets/assets/audio/kc04.6f9dd3e9148a705bcdcb5ea78e314047.mp3",true],["assets/assets/audio/kc05.b976060695657c122edfdb7d7be14949.mp3",true],["assets/assets/audio/kc06.646afa4bd6336c44cc2f844becf78dc4.mp3",true],["assets/assets/audio/kc07.d3be50744fc87a127cf931f1eb43de4e.mp3",true],["assets/assets/audio/kc08.bdab454be0dfdb1818c2fd416c56f7c0.mp3",true],["assets/assets/audio/kc09.bef821e4aa53805f1c62679388f0f58a.mp3",true],["assets/assets/audio/kc10.866538d9874b71348f9bcb42d8f18b97.mp3",true],["assets/assets/audio/kc11.70288c0bae581342c97eaa9535bcf5ac.mp3",true],["assets/assets/audio/kc12.83dd48bb382e5c2e12fa3308d0840d4a.mp3",true],["assets/assets/audio/kc13.4abe3fb47ead057a71c328657fa979f5.mp3",true],["assets/assets/audio/ks01.7d21d43f4040e9bafcfd91cdafc41751.mp3",true],["assets/assets/audio/ks02.8543e1d7f28acd79d9f12601e2eb10c8.mp3",true],["assets/assets/audio/ks03.190c212283d869a5e67084a8d7f9f3b0.mp3",true],["assets/assets/audio/ks04.9a7287badd30b7567e0529714d12235d.mp3",true],["assets/assets/audio/ks05.e230a0c2cd77e4b7dc023d9f4ae1cde2.mp3",true],["assets/assets/audio/ks06.e4dfa702da08df1f899bd220098dab95.mp3",true],["assets/assets/audio/ks07.2ec8c2784730aaac8ae589466f1961a6.mp3",true],["assets/assets/audio/ks08.7bf6e8581a702d1594c688a5c5378e37.mp3",true],["assets/assets/audio/ks09.864ec972fb50c908f5c04787ce7c8376.mp3",true],["assets/assets/audio/ks10.66a8b9167ffe8a73d794095258efd004.mp3",true],["assets/assets/audio/ms01.7dac8bf2410de96cd8453191196d5f86.mp3",true],["assets/assets/audio/ms02.0753f38bfc55f2ec806007330d7548e5.mp3",true],["assets/assets/audio/ms03.60f3aa3289d7bc45263c8fef7ed41f1a.mp3",true],["assets/assets/audio/ms04.4444eba2f42fb108167133ad4c1768fd.mp3",true],["assets/assets/audio/ms05.5f0ecc154d3c53313db8fcd7cd6fb874.mp3",true],["assets/assets/audio/ms06.3bf969d84fc6429112f94f74b5138d3e.mp3",true],["assets/assets/audio/ms07.e561a0ec94e0e633466c0cd29da3ca0b.mp3",true],["assets/assets/audio/ms08.f7fb8a40e4ad45fa9a0ca7245bcdfeb8.mp3",true],["assets/assets/audio/ms09.00cb4873a71f225504f038bc09e85da7.mp3",true],["assets/assets/audio/ms10.0c79cef45bd0c734e0a8c4a0385cbc32.mp3",true],["assets/assets/audio/ms11.ed184884fe3c0ece8a71203f25470856.mp3",true],["assets/assets/audio/ms12.bbd26107ea83e731cf2907b109b5ba8c.mp3",true],["assets/assets/audio/ms13.deb29605bbfc2c625dc7b934d16c899f.mp3",true],["assets/assets/audio/ms14.9a0eaba0ab05f92ea2bd89bd0dc291c4.mp3",true],["assets/assets/audio/ms15.1552383f602f5c325bdbd1b0c208c216.mp3",true],["assets/assets/audio/ms16.55f73dee95e8e1cfe8c1369a03c9895e.mp3",true],["assets/assets/audio/so01.19fbe0988adc2a3fa1c2c89a86b44d64.mp3",true],["assets/assets/audio/so02.bef086159cb98d3c9de428506f7c8161.mp3",true],["assets/assets/audio/so03.c3febcb9190ee30d963ca703efa8564a.mp3",true],["assets/assets/audio/so04.a28ed8d3e0c7d7357beab1752295f007.mp3",true],["assets/assets/audio/so05.f743316e86dac82c6203a277783b5596.mp3",true],["assets/assets/audio/so06.7f33a8fef1ae1e01cd3c88cbcec1b4a2.mp3",true],["assets/assets/audio/so07.fb092a289a02975e67092fcecda2664b.mp3",true],["assets/assets/audio/so08.7c0b19baed1d37fd0fe9bd07f85f3f03.mp3",true],["assets/assets/audio/so09.bdd994de4799c2da9e978b7cdc79f91f.mp3",true],["assets/assets/audio/so10.fda8c3e6b2616d06f29c98c589dcc5d4.mp3",true],["assets/assets/audio/so100.449fe5e44a7ec00e9cde1a6ace9d9e02.mp3",true],["assets/assets/audio/so1000.2c9f36586da5c0b0999ee0a6f6063e5f.mp3",true],["assets/assets/audio/so20.dafb29e3b66137ce0016452ce90568c0.mp3",true],["assets/assets/audio/so2b.3f6af951a76a09cedb930148f3104e65.mp3",true],["assets/assets/audio/so50.ef5d61dea4c69897a857bddefb8c8c73.mp3",true],["assets/assets/audio/sote.40e362b58c5aa85191e7dfbf4a9717fc.mp3",true],["assets/assets/audio/taxi.30427b49643abc5a8fd2848b8db22407.mp3",true],["assets/assets/fonts/BeVietnamPro-Bold.4cf78403c5b33088d1215d0571a118df.ttf",true],["assets/assets/fonts/BeVietnamPro-Medium.9ef521d92e75dec3f13600334e110efc.ttf",true],["assets/assets/fonts/BeVietnamPro-Regular.9213e88a89be1b8c46415c217fcf5bd0.ttf",true],["assets/assets/fonts/BeVietnamPro-SemiBold.546b03f3b8c14023d6178c5df2ba54ea.ttf",true],["assets/assets/photos/bacthem.835ac7491f03284c2b80533a601d590a.webp",true],["assets/assets/photos/bantoi.54ee8ab3ca192ead30e45a844e8a9370.webp",true],["assets/assets/photos/bosong.d07d8763c00fe013084aa74fa5988884.webp",true],["assets/assets/photos/bosong2.565df9358b5de9ab3a132177e7c6afa9.webp",true],["assets/assets/photos/bund.553305b5eff3fec7a8da78ca4094d0a3.webp",true],["assets/assets/photos/c01.7b445c7eee4d86abfac21f35e0abec1f.webp",true],["assets/assets/photos/c02.f97effcb1c7495fe2db3ed6f107ef5c4.webp",true],["assets/assets/photos/c03.ab464e7d1c9b9617bf54ea5f865e49b6.webp",true],["assets/assets/photos/c04.efa75a0f7c78f7ba7ca317588e9239d9.webp",true],["assets/assets/photos/c05.3e9d808d3bb1afcaf013019e5d6f3905.webp",true],["assets/assets/photos/c06.0755d231388bac69ba79099967fa681e.webp",true],["assets/assets/photos/c07.ea0c1591d1a6ec0b126267ac5824b4b9.webp",true],["assets/assets/photos/c08.dd163f1c5162ee9cf52df487a63e274c.webp",true],["assets/assets/photos/c09.b10d11ea344b19412495f92eaef6b416.webp",true],["assets/assets/photos/c10.77a15a3e5427a23330e01638be33a861.webp",true],["assets/assets/photos/c11.127a4ed3dac0bcd8d8f33c72a21ba9fb.webp",true],["assets/assets/photos/c12.1f07854842cce4daec08eb5812c69fdd.webp",true],["assets/assets/photos/c13.0451462eda91607c3ad114ab61f93267.webp",true],["assets/assets/photos/conde.d413c09746e569a2bc9c06ca585e049c.webp",true],["assets/assets/photos/cruise.50390776d83e4569605ccedb1e729566.webp",true],["assets/assets/photos/cuacuon.cac85c5d24a0ca3d7de2746e2d5988b1.webp",true],["assets/assets/photos/d1.2249930ea6697d8e684d62fb9c73a88c.webp",true],["assets/assets/photos/d2.a8705be810271c37aefbeb48fdb8e8f6.webp",true],["assets/assets/photos/d6.d1bfd1c0864df6ab2ddc392f3ca692b8.webp",true],["assets/assets/photos/dinhtuyet.2c78859ebcf47b2440959e61c4334d6c.webp",true],["assets/assets/photos/disney.260407150809ebde74dc14892da2274b.webp",true],["assets/assets/photos/disneydem.dde6a4c1f1adf608bcb699c9b7c2bd55.webp",true],["assets/assets/photos/duongcay.337a98c53ba78b429838377ae58903af.webp",true],["assets/assets/photos/duonggo.18de2029249ae9e43ea33544debb8a6e.webp",true],["assets/assets/photos/duonggo2.d9d773a5c8e3dac6b5c6b61887bd28ae.webp",true],["assets/assets/photos/duvien.f8d7872351f17d55dee0eb7461a5a775.webp",true],["assets/assets/photos/e01.fb6d73fc3b859e0fde4dd0b88292824f.webp",true],["assets/assets/photos/e02.bcc2ee874c5f71f26bb4a60ff90ca9dd.webp",true],["assets/assets/photos/e03.13a1bed18e6201822f62fbe76a867a14.webp",true],["assets/assets/photos/e04.5a34fa5e092be222e6244da86e243be0.webp",true],["assets/assets/photos/e05.cd7713bb69cf8d855e0a2d57b7ade3ef.webp",true],["assets/assets/photos/e06.c3e2ab49921913da2c9f1619bca4af7e.webp",true],["assets/assets/photos/e07.8475d8e3236a5d7af7386d1c2b46519c.webp",true],["assets/assets/photos/e08.63612bc516fd8032a3b6b103c2284cc7.webp",true],["assets/assets/photos/e09.0363755312d5c34c4d90c769a4cbf275.webp",true],["assets/assets/photos/e10.682bca798b5ba24222c94861cfab1ea9.webp",true],["assets/assets/photos/e11.71e828a04d642f3afd16482a0c5752da.webp",true],["assets/assets/photos/e12.b75c9cb5a6faa4254bcd12df769dc462.webp",true],["assets/assets/photos/e13.9c182e45ce177dc430dfafbbff378e0c.webp",true],["assets/assets/photos/e14.31caa123518482fabb16342c107dd11c.webp",true],["assets/assets/photos/e15.f37b76b5a2a7469824b26df1f4493120.webp",true],["assets/assets/photos/e16.c903a52a8f9f84daa279278be5deecab.webp",true],["assets/assets/photos/e17.309c82578f507abf5aa9093533a4e513.webp",true],["assets/assets/photos/e18.f5622a50c9e7dbcb932588893208bac0.webp",true],["assets/assets/photos/gabien.2b56ad31334efe3b2fa823ce13f2318b.webp",true],["assets/assets/photos/gacuon.d905dd78f3f6d1050f06447ed7d4df50.webp",true],["assets/assets/photos/gasan.7f151cd8eef28a59a14854f3db5d5b9d.webp",true],["assets/assets/photos/gatau.e68b9d86cdc895e93dcff08cc68e9e04.webp",true],["assets/assets/photos/gatau2.f8d663df902d078e9d43c5d895463d09.webp",true],["assets/assets/photos/gathang.ce1559e78427df065ee95905edae49a1.webp",true],["assets/assets/photos/gathuonghai.b5b68fd2b84b803f700786fb6582c3c1.webp",true],["assets/assets/photos/gavom.1b45b94dcbf51cd078dc04383d817a6a.webp",true],["assets/assets/photos/gavut.55e8bd834b1786894ce78b030a21a260.webp",true],["assets/assets/photos/gaxanh.664cd16170bc09e5e2551d88058c431c.webp",true],["assets/assets/photos/gheocua.04192b753e04afa49ae66c47ecbcd1dc.webp",true],["assets/assets/photos/ghetuyet.3ea96c33dbb461d54531deee58561c4e.webp",true],["assets/assets/photos/hero.e5ffc2a8443c908571d65691a9b08631.webp",true],["assets/assets/photos/hocau.8f9ddfeb5dfad8c00633c99b021bc8b9.webp",true],["assets/assets/photos/lantern.4e0eb7c88bc63ada27cf58a30fde97c1.webp",true],["assets/assets/photos/laudai.8f7a2c49674a7af58e1987f128f2243d.webp",true],["assets/assets/photos/loituyet.af0622915ecfc8908335c534f7fc9799.webp",true],["assets/assets/photos/ngo.f4a48f3e9070501cc64b7fbb8e813d18.webp",true],["assets/assets/photos/ngodem.26281254ca0e925b7c0156b7aa0f374e.webp",true],["assets/assets/photos/phobund.6b795b844cb306061503426efb33d51b.webp",true],["assets/assets/photos/pholat.80ac8c35498a506212d17446048ed9cd.webp",true],["assets/assets/photos/pvg.cadb896fe96f116258cf278873a884cc.webp",true],["assets/assets/photos/q01.66803fd97d04b02a1b5059ea57b044b2.webp",true],["assets/assets/photos/q02.eb28ad1daebd0a3abb747093a1957e23.webp",true],["assets/assets/photos/q03.2bd80d8e8ddf65dd8b19550dfa0de7a2.webp",true],["assets/assets/photos/q04.e3670ae571012cfe474f7126b5c51782.webp",true],["assets/assets/photos/q06.37f51453551d59214703f272e6e4fb19.webp",true],["assets/assets/photos/q07.e4981a42dd87b00511db48f64980b07e.webp",true],["assets/assets/photos/q08.185635dbb24e3eacb9776db7df77a3c0.webp",true],["assets/assets/photos/q09.81333b39ace63aadca9ae40ac9d46818.webp",true],["assets/assets/photos/q10.b5f0b25bea2218d4a775b303a4ad010e.webp",true],["assets/assets/photos/q11.be7c39e227898eeee8f601ad3eacb096.webp",true],["assets/assets/photos/q14.7fc4dce87ddef850320f0b2137473b0f.webp",true],["assets/assets/photos/qingshan.c2c5eb94a716fb01fe37c2a2a0ef6cfb.webp",true],["assets/assets/photos/quan.f3a10004a0c8e96f98bfd5e970748e63.webp",true],["assets/assets/photos/quanam.1e4d19bba4f8b8c9f1c5b0958aca1758.webp",true],["assets/assets/photos/quanban.16eb4c6717a07c3168bf54aeaf455a76.webp",true],["assets/assets/photos/quanda.b8f073b9ead7ad8ba4b98f622cdf435c.webp",true],["assets/assets/photos/quandem.9b6197b48cfdd712726af13ef3741727.webp",true],["assets/assets/photos/quanden.80f72c5b4c0aed400dafa5b25c9b2e9b.webp",true],["assets/assets/photos/quangach.58aaf2ccd786e73e7d7cc25c33fa323b.webp",true],["assets/assets/photos/quannang.1cc897fb61a323d59aa7e35237ca2399.webp",true],["assets/assets/photos/quansang.acb5aa962c636ab57d755cc7d85a1fe7.webp",true],["assets/assets/photos/quantiec.0b9ab82f4342ec96387454b41ff42051.webp",true],["assets/assets/photos/quantrang.21dec3f97e5c66f05ba51b286b5dec98.webp",true],["assets/assets/photos/santrong.218e5c9fdcfd03c1398e9c3061df7010.webp",true],["assets/assets/photos/sbbang.76a14f4ba7ec1f427570d5668eb138f1.webp",true],["assets/assets/photos/sbbay.0b511609b380451cd9be49e1cf93ebff.webp",true],["assets/assets/photos/sbcho.4559af62fa66dbbf26178488f0116a03.webp",true],["assets/assets/photos/sbcua.26ad48370f86def24e7ebeb5d7b80cc3.webp",true],["assets/assets/photos/sbghe.4b64e1da83cdc0bda05dd8798e413334.webp",true],["assets/assets/photos/sbkinh.a2fa1cc925578fa888ac9efdde265e9f.webp",true],["assets/assets/photos/sbkinh2.46ee0a37992c07aefdf06b135fd0b6eb.webp",true],["assets/assets/photos/sbnang.a3bb2d1ecbdf449647a5a390df8a72cb.webp",true],["assets/assets/photos/sbong.01a145ebe2cf9df75ff09887b684e931.webp",true],["assets/assets/photos/sbrong.efbad2162508508de5755e8643c027da.webp",true],["assets/assets/photos/sbsanh.2c3dcc1d193d08534992aee70f974952.webp",true],["assets/assets/photos/songcheng.3d57cacecc2a984247b6656e01108bbd.webp",true],["assets/assets/photos/starbucks.e622d0e918644919825e95856d13dcb4.webp",true],["assets/assets/photos/taxi.3b6af1ea6baf68dfad746ef7c811ac10.webp",true],["assets/assets/photos/thangmay.99e6596cf7347dc931c04f9452a9a8bd.webp",true],["assets/assets/photos/tianzifang.b4f3c38baa7c2fc45cec433e019d5e2c.webp",true],["assets/assets/photos/tuongcam.c66907a1031478a7fe0c734f38acfd0c.webp",true],["assets/assets/photos/tuongtrang.45f8c463ac3d355737a07d606b3ed48f.webp",true],["assets/assets/photos/vachsang.e3b125a3f1957f485c444bdda56d6b56.webp",true],["assets/assets/photos/westlake.ee5ea5ded0066a0326e520e169e427cb.webp",true],["assets/assets/photos/wuzhen.fef13329b65bb30c0b6913f044c7e551.webp",true],["assets/assets/photos/wuzhenday.8552de6c1436a3d8f75c0fc1fca76010.webp",true],["assets/assets/photos/wuzhendem.e1de0f9e71fb72d03d70cb53f932a2fd.webp",true],["assets/assets/photos/xintiandi.bb3e062148b7ca544437aca706f52195.webp",true],["assets/assets/photos/yuyuan.90229fabc406a9699919daa999cad68b.webp",true],["assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png",true],["assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png",true],["assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png",true],["assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png",true],["assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png",true],["assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png",true],["assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png",true],["assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png",true],["assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png",false],["assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png",false],["assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png",false],["assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png",true],["assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png",false],["assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png",false],["assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png",false],["assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png",true],["assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png",true],["assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png",true],["dang/bund.json",false],["dang/disney.json",false],["dang/duvien.json",false],["dang/hem.json",false],["dang/nhaga.json",false],["dang/otran.json",false],["dang/otrandem.json",false],["dang/quan.json",false],["dang/sanbay.json",false],["dang/tayho.json",false],["dang/thanhson.json",false],["favicon.ico",false],["icon-192.png",false],["icon-512.png",false],["icon-maskable-512.png",false],["index.html",false],["manifest.json",false],["nhan-canh/LICENSE.txt",false],["nhan-canh/mang.4ef9993e64c12f6df324896d5bf2bb0c.bin",true],["nhan-canh/mang.7bd5f84590e21487b99286f510af0ab2.json",true],["nhan-canh/mat.a73e6a658559477fe8f2a85d6fdbcee7.js",true],["nhan-canh/tfjs-backend-wasm-simd.cf41fa7469ecf502893430b2ef30c155.wasm",true],["nhan-canh/tfjs-backend-wasm.3c747f8fc7240666bfb6223beb8f1a05.wasm",true]]; // [đường dẫn tương đối, có mã băm trong tên?]
const CACHE = 'di-thuong-hai';
const SHELL = 'index.html';
const RETRIES = 3;
const PARALLEL = 4;
/** Trang đời mới trả lời trong chừng này. Không trả lời là trang đời cũ, phải mở lại giúp nó. */
const REPLY_TIME = 1_500;
/** Đang chụp ảnh thì đừng mở lại trang, kẻo mất ảnh chưa lưu. */
const BUSY_PAGE = '/cong-cu/chup';

const urlOf = (path) => new URL(path, self.registration.scope).href;
// Ảnh, âm thanh và phần nhận cảnh tải sau, thiếu vẫn mở được app.
const isMedia = (path) => /\.(mp3|webp)$|^nhan-canh\//.test(path);

async function fetchInto(cache, path) {
  for (let attempt = 1; attempt <= RETRIES; attempt += 1) {
    try {
      const response = await fetch(urlOf(path), { cache: 'no-cache' });
      if (response.status === 200) {
        await cache.put(urlOf(path), response);
        return true;
      }
    } catch (error) {
      // Mạng chập chờn: chờ một chút rồi thử lại.
    }
    await new Promise((resolve) => setTimeout(resolve, attempt * 800));
  }
  return false;
}

async function countCached(cache) {
  const have = new Set((await cache.keys()).map((request) => request.url));
  return FILES.filter(([path]) => have.has(urlOf(path))).length;
}

async function report(cache, failed) {
  const message = { type: 'offline-status', have: await countCached(cache), total: FILES.length, failed };
  const clients = await self.clients.matchAll({ includeUncontrolled: true });
  clients.forEach((client) => client.postMessage(message));
}

let running = null;

/** Tải các file còn thiếu, mỗi file độc lập nên một file lỗi không làm hỏng cả lượt. */
function fillCache() {
  if (running) return running;
  running = (async () => {
    const cache = await caches.open(CACHE);
    const have = new Set((await cache.keys()).map((request) => request.url));
    const queue = FILES.map(([path]) => path).filter((path) => !have.has(urlOf(path)));
    let failed = 0;
    let done = 0;
    const worker = async () => {
      while (queue.length) {
        if (!(await fetchInto(cache, queue.shift()))) failed += 1;
        done += 1;
        if (done % 6 === 0) await report(cache, 0);
      }
    };
    await Promise.all(Array.from({ length: PARALLEL }, worker));
    await report(cache, failed);
  })().finally(() => {
    running = null;
  });
  return running;
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      const have = new Set((await cache.keys()).map((request) => request.url));
      // Khung app phải đủ mới cài. File tên không có mã băm thì luôn tải lại bản mới.
      const needed = FILES.filter(([path, hashed]) => !isMedia(path) && !(hashed && have.has(urlOf(path))));
      // index.html vào sau cùng để không bao giờ trỏ tới mã chưa tải xong.
      const ordered = needed.map(([path]) => path).filter((path) => path !== SHELL);
      const results = await Promise.all(ordered.map((path) => fetchInto(cache, path)));
      if (results.includes(false) || !(await fetchInto(cache, SHELL))) throw new Error('Chưa tải đủ khung app');
      // Máy chủ đôi khi trả trang đời cũ kèm service worker đời mới. Gặp vậy thì bỏ lượt này, lần sau cài lại.
      const page = await (await cache.match(urlOf(SHELL))).text();
      if (!page.includes(self.VERSION)) throw new Error('Trang chưa cùng đời với service worker');
      await self.skipWaiting();
    })()
  );
});

/** Bỏ file của bản trước. Chỉ gọi khi trang bản mới đã chạy, để trang cũ đang mở không bị mất ảnh. */
async function dropOld() {
  const cache = await caches.open(CACHE);
  const wanted = new Set(FILES.map(([path]) => urlOf(path)));
  const old = (await cache.keys()).filter((request) => !wanted.has(request.url));
  await Promise.all(old.map((request) => cache.delete(request)));
}

/** Hỏi trang đang mở có tự lo việc lên bản mới không. */
function handlesUpdate(client) {
  return new Promise((resolve) => {
    const { port1, port2 } = new MessageChannel();
    port1.onmessage = () => resolve(true);
    setTimeout(() => resolve(false), REPLY_TIME);
    client.postMessage({ type: 'new-version', version: self.VERSION }, [port2]);
  });
}

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      await self.clients.claim();
      const pages = await self.clients.matchAll({ type: 'window' });
      await Promise.all(
        pages.map(async (page) => {
          if (page.url.includes(BUSY_PAGE) || (await handlesUpdate(page))) return;
          // Bản trước 24/12/2026 không biết tự mở lại, để yên là người dùng thấy bản cũ mãi.
          // Không chờ lệnh này: trang mở lại phải đợi service worker bật xong, chờ nhau là kẹt.
          page.navigate(page.url).catch(() => undefined);
        })
      );
    })()
  );
});

self.addEventListener('message', (event) => {
  const { type, version } = typeof event.data === 'string' ? { type: event.data } : (event.data ?? {});
  if (type !== 'fill-cache') return;
  event.waitUntil(version === self.VERSION ? dropOld().then(fillCache) : fillCache());
});

/** Safari trên iPhone chỉ phát âm thanh khi máy chủ trả đúng đoạn được hỏi (206). */
async function slice(response, range) {
  const body = await response.blob();
  const match = /^bytes=(\d*)-(\d*)$/.exec(range);
  const suffix = match && match[1] === '' ? Number(match[2]) : 0;
  const start = !match ? NaN : suffix ? Math.max(body.size - suffix, 0) : Number(match[1]);
  const end = match && match[1] !== '' && match[2] !== '' ? Math.min(Number(match[2]), body.size - 1) : body.size - 1;
  if (!Number.isFinite(start) || start > end) {
    return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${body.size}` } });
  }
  return new Response(body.slice(start, end + 1), {
    status: 206,
    headers: {
      'Accept-Ranges': 'bytes',
      'Content-Length': String(end - start + 1),
      'Content-Range': `bytes ${start}-${end}/${body.size}`,
      'Content-Type': response.headers.get('Content-Type') || 'audio/mpeg',
    },
  });
}

async function respond(request) {
  const cache = await caches.open(CACHE);
  const key = request.mode === 'navigate' ? urlOf(SHELL) : request.url;
  const cached = await cache.match(key, { ignoreSearch: true });
  if (!cached) return fetch(request);
  const range = request.headers.get('range');
  return range ? slice(cached, range) : cached;
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  event.respondWith(respond(request));
});
