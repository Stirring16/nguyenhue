'use strict';
let vi = false, slide = 0, timer, panelState;
const pick = (en,vn)=>vi?vn:en;
const $=s=>document.querySelector(s);
const panel=$('#panel'), bag=[0,0,0];
const icon=n=>'<svg aria-hidden="true"><use href="#'+n+'"/></svg>';
const price=n=>n.toLocaleString('vi-VN')+' ₫';
const total=()=>bag.reduce((s,v,i)=>s+v*products[i].price,0);
const products=[
 {image:'coffee',other:'cherries',price:120000,
 name:['Gia Lai coffee','Cà phê Gia Lai'],tag:['Roasted coffee · 250 g','Cà phê rang · 250 g'],
 lead:['A cup of the Central Highlands','Hương vị cao nguyên'],
 story:['The red basalt soil and highland climate help give Gia Lai coffee its distinctive flavor. Behind every cup are the farmers who pick and sort the ripe cherries.','Đất đỏ bazan và khí hậu cao nguyên góp phần tạo nên hương vị riêng của cà phê Gia Lai. Đằng sau mỗi tách cà phê là những người nông dân thu hái, lựa từng quả chín.'],
 tip:['Brew slowly in a Vietnamese phin filter. Enjoy it black or add condensed milk.','Pha chậm bằng phin. Thưởng thức cà phê đen hoặc thêm sữa đặc.']},
 {image:'cake',other:'filling',price:15000,
 name:['Bánh ít','Bánh ít lá gai'],tag:['Sticky rice cake · 1 piece','Bánh nếp nhân dừa đậu xanh · 1 cái'],
 lead:['A little gift wrapped in banana leaves','Món quà nhỏ trong lớp lá chuối'],
 story:['Unwrap the banana leaf to reveal soft sticky rice dough darkened with gai leaves. Inside is a golden filling of mung beans and coconut.','Mở lớp lá chuối, bạn sẽ thấy vỏ bánh dẻo làm từ bột nếp và lá gai. Bên trong là nhân đậu xanh vàng quyện cùng dừa.'],
 tip:['Break the cake in half to see the filling. Try it with a small cup of hot tea.','Tách bánh làm đôi để thấy lớp nhân. Dùng cùng một tách trà nóng.']},
 {image:'beef',other:'salt',price:250000,
 name:['Bò một nắng','Bò một nắng'],tag:['Sun-dried beef · 500 g','Bò một nắng và muối kiến vàng · 500 g'],
 lead:['One day in the sun','Một ngày dưới nắng'],
 story:['Seasoned strips of beef spend a day drying in the sun. When grilled, the edges turn smoky while the center stays tender.','Thịt bò thái miếng được tẩm gia vị rồi phơi một nắng. Khi nướng, miếng thịt thơm mùi khói, bên trong vẫn mềm.'],
 tip:['Grill thoroughly, tear along the grain and dip in muối kiến vàng, a tangy local salt made with weaver ants.','Nướng chín, xé dọc thớ thịt và chấm với muối kiến vàng chua dịu.']}
];
function hero(){
 const panels=[
 ['harvest',pick('Central Highlands, Vietnam','Tây Nguyên, Việt Nam'),pick('From Gia Lai','Từ Gia Lai'),pick('to the world.','ra thế giới.'),pick('Discover three local specialties and the people who bring them to your table.','Khám phá ba đặc sản và những con người làm nên hương vị quê hương.'),'products',pick('Explore products','Xem sản phẩm')],
 ['coffee',pick('Gia Lai, Vietnam','Gia Lai, Việt Nam'),pick('A slower','Một tách'),pick('morning.','cà phê.'),pick('Meet the people behind each cup of Gia Lai coffee.','Gặp những người chăm chút từng trái cà phê chín đỏ.'),'story',pick('Our story','Câu chuyện của chúng mình')],
 ['valley',pick('Pleiku, Vietnam','Pleiku, Việt Nam'),pick('Rooted in','Từ đất đỏ'),pick('red soil.','bazan.'),pick('Our journey started with a question about the coffee harvest.','Hành trình bắt đầu từ một câu hỏi giản dị về mùa cà phê.'),'story',pick('Read our story','Đọc câu chuyện')]
 ];
 const [img,location,a,b,sub,href,cta]=panels[slide];
 $('.scene').src='images/'+img+'.webp';
 $('#caption').innerHTML='<div class="place">'+icon('pin')+location+'</div><h1>'+a+'<br><i>'+b+'</i></h1><p>'+sub+'</p><a class="cta" href="#'+href+'">'+cta+icon('right')+'</a>';
 $('#index').textContent='0'+(slide+1)+' / 03';
}
function render(){
 document.documentElement.lang=vi?'vi':'en';
 document.querySelectorAll('[data-vi]').forEach(e=>e.textContent=vi?e.dataset.vi:e.dataset.en);
 const labels={'#lang':pick('Chuyển sang tiếng Việt','Switch to English'),'.cart':pick('Shopping bag','Giỏ hàng'),'.bubble':pick('Product questions','Hỏi về sản phẩm'),'[data-act=prev]':pick('Previous slide','Ảnh trước'),'[data-act=next]':pick('Next slide','Ảnh tiếp')};
 Object.entries(labels).forEach(([k,v])=>$(k).setAttribute('aria-label',v));
 hero();
 $('#cards').innerHTML=products.map((p,i)=>'<article class="card"><button class="photo" data-act="detail" data-i="'+i+'" aria-label="'+pick('View ','Xem ')+pick(...p.name)+'"><img src="images/'+p.image+'.webp" alt="'+pick(...p.name)+'"></button><div class="name"><h3><button data-act="detail" data-i="'+i+'">'+pick(...p.name)+'</button></h3><button class="add" data-act="add" data-i="'+i+'" aria-label="'+pick('Add ','Thêm ')+pick(...p.name)+'">'+icon('plus')+'</button></div><p>'+pick(...p.tag)+'</p><b class="price">'+price(p.price)+'</b></article>').join('');
}
function count(){ $('#counter').textContent=bag.reduce((s,x)=>s+x,0) }
function flash(s){clearTimeout(timer);$('#toast').textContent=s;timer=setTimeout(()=>$('#toast').textContent='',2100)}
function show(kind,i=0){
 panelState=kind;
 let title='',content='',img='';
 const demo=pick('Practice order only. No payment, delivery or personal details.','Đặt hàng thử. Không thu tiền, giao hàng hay lấy thông tin cá nhân.');
 if(kind==='detail'){
  const p=products[i];title=pick(...p.name);
  img='<img class="heroimg" alt="" src="images/'+p.other+'.webp">';
  content='<div class="eyebrow">'+pick(...p.tag)+'</div><p class="description">'+pick(...p.story)+'</p><p><b>'+pick('How to enjoy it','Cách thưởng thức')+'</b></p><p class="description">'+pick(...p.tip)+'</p><button class="buy" data-act="add" data-i="'+i+'">'+icon('bag')+pick('Add to bag','Thêm vào giỏ')+' · '+price(p.price)+'</button>';
 }else if(kind==='cart'){
  title=pick('Your bag','Giỏ hàng');
  if(!total())content='<p>'+pick('Your bag is empty. Try a local specialty!','Giỏ hàng đang trống. Mời bạn chọn một món nhé!')+'</p><button class="buy" data-act="shop">'+pick('Browse products','Xem sản phẩm')+icon('right')+'</button>';
  else content=products.map((p,j)=>!bag[j]?'':'<div class="row"><img alt="" src="images/'+p.image+'.webp"><div class="item"><b>'+pick(...p.name)+'</b><small>'+price(bag[j]*p.price)+'</small></div><div class="qty"><button data-act="minus" data-i="'+j+'" aria-label="'+pick('Remove one ','Bớt một ')+pick(...p.name)+'">'+icon('minus')+'</button><output>'+bag[j]+'</output><button data-act="plus" data-i="'+j+'" aria-label="'+pick('Add one ','Thêm một ')+pick(...p.name)+'" '+(bag[j]>=99?'disabled':'')+'>'+icon('plus')+'</button></div></div>').join('')+'<div class="total">'+pick('Total','Tổng cộng')+'<b>'+price(total())+'</b></div><button class="buy" data-act="demo">'+pick('Try demo checkout','Đặt hàng thử')+icon('right')+'</button><p class="demo">'+demo+'</p>';
 }else if(kind==='done'){
  title=pick('Thank you for visiting!','Cảm ơn bạn đã ghé thăm!');
  content='<p>'+pick('Your demo is complete. No order was sent. Visit our booth to meet the team.','Bạn đã hoàn tất phần trải nghiệm. Không có đơn hàng thật nào được gửi đi. Hẹn gặp bạn tại gian hàng!')+'</p><button class="buy" data-act="shop">'+pick('Back to shop','Về gian hàng')+'</button>';
 }else{
  title=pick('Customer support in English','Hỏi đáp tại gian hàng');
  const qa=[
  [pick('What makes Gia Lai coffee special?','Cà phê Gia Lai có gì đặc biệt?'),pick(...products[0].story)],
  [pick('What is inside bánh ít?','Bánh ít có nhân gì?'),pick(...products[1].story)],
  [pick('How do I eat bò một nắng?','Bò một nắng ăn thế nào?'),pick(...products[2].tip)],
  [pick('Can I place a real order?','Tôi có thể mua hàng thật không?'),demo+' '+pick('The prices and package sizes are examples for our school fair.','Giá và quy cách đóng gói là ví dụ trong hội chợ trường.')]];
  content='<p class="helptext">'+pick('Choose a question or visit our team at the school fair.','Chọn câu hỏi hoặc gặp nhóm tại hội chợ trường.')+'</p>'+qa.map(([q,a],k)=>'<details class="faq" '+(!k?'open':'')+'><summary>'+q+'</summary><p>'+a+'</p></details>').join('');
 }
 panel.innerHTML='<button class="close" data-act="close" aria-label="'+pick('Close','Đóng')+'">'+icon('close')+'</button>'+img+'<div class="panelbody"><h2 id="ptitle">'+title+'</h2>'+content+'</div>';
 if(!panel.open){panel.showModal();panel.scrollTop=0}
}
document.addEventListener('click',e=>{
 const btn=e.target.closest('[data-act]');
 if(!btn){if(e.target===panel){let r=panel.getBoundingClientRect();if(e.clientX<r.left||e.clientY<r.top||e.clientX>r.right||e.clientY>r.bottom)panel.close()}return}
 const act=btn.dataset.act,i=Number(btn.dataset.i);
 if(act==='lang'){vi=!vi;render();flash('')}
 if(act==='prev'||act==='next'){slide=(slide+(act==='next'?1:2))%3;hero()}
 if(['detail','cart','help'].includes(act))show(act,i);
 if(act==='close'||act==='shop'){panel.close();if(act==='shop')location.hash='products'}
 if(act==='add'){
  if(bag[i]<99){bag[i]++;count();if(panel.open)show('cart');else flash(pick(...products[i].name)+pick(' added to bag',' đã thêm vào giỏ'))}
  else show('cart');
 }
 if(act==='plus'||act==='minus'){bag[i]=Math.max(0,Math.min(99,bag[i]+(act==='plus'?1:-1)));count();show('cart');panel.querySelector('[data-act="'+act+'"][data-i="'+i+'"]')?.focus()}
 if(act==='demo'&&panelState==='cart'&&total()){bag.fill(0);count();show('done')}
});
render();
