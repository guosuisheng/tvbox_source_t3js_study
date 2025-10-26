var rule = {
	title: '中国人线上看',
	host: 'https://chinaq.fun',
	url: '/fyclass/',
	//https://chinaqtv.co/vodsearch/.html?wd=4
	searchUrl: '/vodsearch/.html?wd=**',
	searchable: 2,//是否启用全局搜索,
	quickSearch: 0,//是否启用快速搜索,
	filterable: 0,//是否启用分类筛选,
	headers: { 'User-Agent': 'PC_UA' },
	class_parse: "#navigation li:gt(0);a&&Text;a&&href;/.*/(.*)/",
	//class_name: "ALL&CN&KR", // 静态分类名称拼接, &分隔
  //class_url: "all&cn&kr", // 静态分类标识拼接, &分隔	
	play_parse: true,
	//pagecount: {"13":1,"14":1,"15":1,"20":1,"21":1,"22":1,"3":1},
	limit: 6,
	lazy: `js:
		if(/embed=/.test(input)) {
				let url = input.match(/embed=(.*?)&/)[1];
				url = base64Decode(url);
				input = {
						jx:0,
						url: url.split('#')[0],
						parse: 0
				}
		} else if (/\\?url=/.test(input)){
				input = {
						jx:0,
						url: input.split('?url=')[1].split('#')[0],
						parse: 0
				}
		} else {

		  console.log(input);
			let url=input.url;
			let html=request(input);
  	  const openString = "qplays";
			const regex = /xhr\.open\('GET', '\{(\w+)\}'\);/;
		  const openIndex = html.indexOf(openString);
			const closeIndex = html.indexOf("'",openIndex);
			const match=html.substring(openIndex, closeIndex);

			console.log(openIndex,closeIndex);
			console.log(closeIndex);

			let host='https://chinaq.fun';

			let url2=host+'/' + match ;

			let html2 = request(url2);

			let pdata = JSON.parse(html2).video_plays;

			console.log(pdata[0].play_data);


			input = {
						jx:0,
						url: pdata[0].play_data,
						parse: 0
				}			
			input;
		}
	`,
	推荐: '*',
	double: true,
	一级: '.channel .drama_rich li;a&&Text;a&&href;a&&href;a&&href;a&&href;a&&href',
	//二级访问前: 'let jump=request(MY_URL).match(/href="(.*?)"/)[1];log(jump);MY_URL=urljoin2(MY_URL,jump)', // 二级发起前处理逻辑。解决特殊情况一级给出的链接非二级真实源码而是前端重定向链接的源码
  // 二级 *表示规则无二级,直接拿一级的链接进行嗅探
	二级: {
		"title": ".items li a&&Text",
		"content": ".description&&Text",
		"tabs": "",
		"tab_text": "",
		"lists": ".items ul li > a"
}
}
