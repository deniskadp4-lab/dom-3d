// Rooms, furniture catalogue, placement and understanding of Russian commands. No drawing here, so it can be tested on its own.
(function (root) {
'use strict';
const T = { // name, gender-neutral accusative, w = stands with its back to a wall, c = stands free, f = flat or hanging (never collides), m = material that a colour changes
 kitchen:{n:'кухня',fix:1,m:['sage']}, kitchen_up:{n:'верхние шкафы',fix:1,f:1,m:['cream']},
 fireplace:{n:'камин',w:1,m:['darkmarble']}, book12:{n:'стеллаж',w:1,m:['walnut']}, book14:{n:'стеллаж',w:1,m:['walnut']}, book27:{n:'стеллаж',w:1,m:['walnut']},
 sofaL:{n:'угловой диван',w:1,m:['boucle']}, sofaLm:{n:'угловой диван',w:1,m:['boucle']}, sofa2:{n:'диван',w:1,m:['fgrey']}, armchair:{n:'кресло',c:1,m:['folive']}, pouf:{n:'пуф',c:1,m:['fgrey']},
 coffee2:{n:'журнальные столики',c:1,m:['walnut']}, coffee1:{n:'журнальный столик',c:1,m:['oak']},
 rugB:{n:'большой ковёр',c:1,f:1,m:['rug1']}, rugM:{n:'ковёр',c:1,f:1,m:['rug1']}, rugL:{n:'дорожка',c:1,f:1,m:['rug2']}, rugS:{n:'коврик',c:1,f:1,m:['towel']},
 tvflat:{n:'телевизор на стене',w:1,f:1,m:['black']}, table:{n:'обеденный стол',c:1,m:['walnut']}, bedpanel:{n:'панель изголовья',w:1,f:1,m:['walnut']},
 tv:{n:'телевизор с тумбой',w:1,m:['walnut']}, tvwall:{n:'ТВ-стена',w:1,m:['walnut']}, arclamp:{n:'торшер',w:1,m:['brass']}, plant:{n:'растение',w:1,m:['potd']}, plantS:{n:'растение',w:1,m:['pot']},
 art0:{n:'картина',w:1,f:1,m:['darkoak']}, art1:{n:'картина',w:1,f:1,m:['darkoak']}, art2:{n:'картина',w:1,f:1,m:['darkoak']}, curtain:{n:'шторы',w:1,f:1,m:['linen']}, pendant:{n:'подвесной светильник',c:1,f:1,m:['olive']}, ring:{n:'люстра-кольца',c:1,f:1,m:['brass']},
 bed:{n:'кровать',w:1,m:['folive']}, bed1:{n:'односпальная кровать',w:1,m:['folive']}, nightstand:{n:'прикроватная тумба',w:1,m:['walnut']}, wardrobe:{n:'шкаф-купе',w:1,m:['cream','walnut']}, wardrobeS:{n:'шкаф',w:1,m:['cream','walnut']}, dresser:{n:'комод',w:1,m:['walnut']}, dtable:{n:'туалетный столик',w:1,m:['walnut']},
 desk:{n:'письменный стол',w:1,m:['walnut']}, ochair:{n:'рабочее кресло',c:1,m:['leather']}, dining:{n:'обеденный стол со стульями',c:1,m:['walnut']}, chair:{n:'стул',c:1,m:['boucle']}, stool:{n:'барный стул',c:1,m:['leather']},
 hall:{n:'шкаф со скамьёй',w:1,m:['walnut']}, console:{n:'консоль с зеркалом',w:1,m:['walnut']}, utility:{n:'постирочная',w:1,m:['sage']}, washer:{n:'стиральная машина',w:1,m:['white']},
 toilet:{n:'унитаз',w:1,m:['white']}, vanity:{n:'тумба с раковиной',w:1,m:['walnut']}, vanityS:{n:'раковина',w:1,m:['walnut']}, bath:{n:'ванна',w:1,m:['marble']}, shower:{n:'душевая кабина',w:1,corner:1,m:['tilesO']}, showerW:{n:'душ во всю ширину',w:1,m:['marble']}, boiler:{n:'бойлер',w:1,m:['white']}
};
const FAM = {bath:['bath','shower','showerW'], sofa:['sofaL','sofaLm','sofa2'], bed:['bed','bed1'], basin:['vanity','vanityS'], tv:['tvwall','tv','tvflat'], dining:['table','dining'], book:['book12','book14','book27'], rug:['rugB','rugM','rugL','rugS'], coffee:['coffee1','coffee2'], wardrobe:['wardrobe','wardrobeS','hall'], plant:['plant','plantS'], art:['art0','art1','art2'], lamp:['pendant','ring'], shower:['shower','showerW'], washer:['washer','utility']};
const famOf = t => Object.keys(FAM).filter(k => k !== 'bath' || t !== 'x').find(k => FAM[k].includes(t));
const FOOT = {plant: [[-190,0,190,380]], plantS: [[-150,0,150,300]], sofaL: [[-1450,0,1450,1000],[500,0,1450,1800]], sofaLm: [[-1450,0,1450,1000],[-1450,0,-500,1800]], vanity: [[-455,0,455,460]], vanityS: [[-315,0,315,440]], bed: [[-835,0,835,2060]], arclamp: [[-160,0,160,310]], dresser: [[-560,0,560,404]], armchair: [[-390,0,390,770]], table: [[-900,0,900,900]], coffee2: [[-555,10,675,1030]], boiler: [[-230,10,230,470]]};
const DEFAULT = [
 ['kitchen',0,0,0],['kitchen_up',0,0,0],['stool',4470,8040,0],['stool',4470,7450,0],['table',3750,6650,90],['chair',2320,6070,-90],['chair',2320,6650,-90],['chair',2320,7230,-90],['chair',4280,6070,90],['chair',4280,6650,90],['chair',4280,7230,90],['pendant',3300,6050,0],['pendant',3300,6500,0],['pendant',3300,6950,0],['rugM',1270,6750,0],['sofa2',1270,6260,0],['coffee1',1270,7270,0],['tvwall',1375,8672,180],['plant',760,5560,0],['curtain',2600,8672,180],['curtain',4860,8672,180],['art1',5200,4899,0],
 ['fireplace',10320,4536,180],['book12',9003,5145,180],['book14',11758,5153,180],['rugB',10300,1300,0],['sofaL',10780,700,0],['coffee2',10175,2280,0],['armchair',8980,3960,-128],['arclamp',9060,380,0],['plantS',8700,310,0],['ring',10380,2220,0],['curtain',9190,304,0],['curtain',11420,304,0],['curtain',12464,1500,90],['curtain',12464,3780,90],['art0',8418,3000,-90],
 ['rugM',1500,1480,-90],['bed',340,1480,-90],['bedpanel',304,1480,-90],['nightstand',304,470,-90],['nightstand',304,2555,-90],['wardrobe',1320,3419,180],['armchair',3520,2150,115,{folive:'#6e675d'}],['pouf',2960,2530,0],['dresser',4346,2000,90],['dtable',4691,3419,180],['plantS',3900,480,0],['curtain',1370,304,0],['curtain',3770,304,0],
 ['rugM',11500,6990,90,{rug1:'#8f867a'}],['book27',12463,6990,90],['desk',10950,6990,90],['ochair',11640,6990,90],['armchair',10090,8390,-135],['plant',11250,5345,0],['curtain',10060,8670,180],['curtain',12050,8670,180],['art2',9600,7400,-90],
 ['hall',6244,1950,-90],['rugL',7760,3400,90],['console',8262,3500,90],['plant',6700,5800,0],['art2',6244,5550,-90],['boiler',5630,2790,0],
 ['bath',8548,8670,180],['vanity',7604,7230,-90],['toilet',9492,7180,90],['rugS',8500,7200,0],
 ['showerW',5278,2506,180],['vanityS',6103,660,90],['toilet',6103,1270,90],['rugS',5250,900,0],
 ['utility',1265,3532,0]
];
const FLOOR0 = {KITCHEN:'stone',CORRIDOR:'stone','WC MAIN':'stone','BAIE JOS':'stone',UR:'stone',BOILER:'stone','MAIN ROOM':'oak',LIVING:'oak',OFFICE:'oak'};
const FLOORS = {stone:'светлый камень',marble:'белый мрамор',darkmarble:'тёмный мрамор',oak:'светлый дуб',walnut:'тёмное дерево',herring:'паркет ёлочкой',grey:'серая плитка',concrete:'бетон',checker:'чёрно-белая клетка',carpet:'ковролин',terra:'терракотовая плитка'};
const COLORS = [['тёмно-зелёный',/темно.?зелен/,'#3f4f3c'],['тёмно-синий',/темно.?син/,'#26344a'],['светло-серый',/светло.?сер/,'#cfccc6'],['тёмно-серый',/темно.?сер|графит|антрацит/,'#45464a'],['шалфейный',/шалфе|оливк/,'#7f8374'],['изумрудный',/изумруд/,'#1f5c4a'],['зелёный',/зелен/,'#5f7a55'],['голубой',/голуб/,'#9fb8c8'],['бирюзовый',/бирюз/,'#4f9a97'],['синий',/син(ий|яя|юю|им|ие|его|ей|их)/,'#34507a'],['бордовый',/бордо|винн/,'#6b2b30'],['красный',/красн/,'#a83a32'],['терракотовый',/террак|кирпич/,'#b1694a'],['оранжевый',/оранж/,'#cf7a3a'],['горчичный',/горчич/,'#c29a3f'],['жёлтый',/желт/,'#dcb955'],['розовый',/розов|пудр/,'#d9aca5'],['фиолетовый',/фиолет|сирен|лилов/,'#7a628f'],['шоколадный',/шокол/,'#4d3529'],['коричневый',/коричн/,'#7a5a44'],['кремовый',/кремов|молочн|слонов/,'#ebe3d3'],['бежевый',/беж|песочн/,'#d8c9b2'],['серый',/сер(ый|ая|ую|ым|ые|ого|ой|ых|ое)/,'#9a9893'],['чёрный',/черн/,'#232323'],['белый',/бел(ый|ая|ую|ым|ые|ого|ой|ых|ое)|белоснеж/,'#f5f3ee'],['золотой',/золот|латун/,'#bfa06c'],['дубовый',/дуб/,'#c4ab8b'],['ореховый',/орех/,'#75594a']];
const ROOMRE = [['BAIE JOS',/нижн\S* (ванн|туал|сануз)|(ванн|туал|сануз)\S* (внизу|нижн)|больш\S* ванн|общ\S* ванн|гостев\S* (ванн|туал|сануз)|бая ?жос|baie/],['WC MAIN',/(главн|хозяйск|мастер|малень\S*|верхн\S*)\S* (ванн|туал|сануз)|(ванн|туал|сануз|душ)\S* (при|в|у|около|возле) спальн|wc|в туалет|в сануз/],['KITCHEN',/(в|во|на|из|с|со|для|по|у) кухн|столов(ой|ую)|кухне|покажи кухн|открой кухн|зайди.*кухн/],['LIVING',/гостин|ливинг|living|\bзал(е|а|у)?( |$)|в зал|камин(н|ом зал)/],['MAIN ROOM',/спальн|мастер.?рум|main ?room/],['OFFICE',/офис|кабинет/],['CORRIDOR',/коридор|холл|прихож|антре/],['UR',/утилит|ютилити|постирочн|прачечн|юти?р|\bur\b/],['BOILER',/бойлерн|котельн/],['BAIE JOS',/(^| )(ванн(ую|ой|ая|ои)|ванную комнат)/]];
const ITEMRE = [['shower',/душ/],['bath',/ванн(а|у|ы|е|ой|очку)?( |$)|джакузи/],['toilet',/унитаз|туалет(?!н)/],['vanity',/раковин|умывальн|тумб\S* (с|под) раков/],['washer',/стирал|сушил|машинк/],['desk',/(письменн|рабоч|компьютерн)\S* стол|стол \S*(письменн|рабоч|компьютерн)\S*/],['coffee',/(журнальн|кофейн)\S* стол|стол (журнальн|кофейн)\S*|журнальн|столик(?! туал)/],['dtable',/туалетн\S* стол|трюмо/],['dining',/(обеденн|кухонн)\S* стол|стол\S* (со стуль|на шест|обеден)/],['nightstand',/прикроватн|тумбочк/],['stool',/барн\S*/],['ochair',/(рабоч|офисн|компьютерн)\S* (кресл|стул)/],['sofaL',/углов\S* диван|диван\S* углов|(больш\S*) диван/],['sofa',/диван/],['armchair',/кресл/],['pouf',/пуф/],['bed1',/(односпальн|детск|маленьк\S*|узк\S*) кроват/],['bed',/кроват/],['wardrobe',/шкаф(?!\S* (верхн|нижн|кухон))|гардероб/],['book',/стеллаж|книжн|полк/],['dresser',/комод/],['tv',/телевизор|телек|\bтв\b|(^| )тв( |$)/],['rug',/ков(е|ё)?р(?!олин)|коврик|дорожк/],['arclamp',/торшер|напольн\S* ламп/],['ring',/люстр/],['pendant',/светильник|подвес|ламп/],['plant',/растени|цвет(ок|ы|ка|ком)( |$)|пальм|фикус|горшок/],['art',/картин|постер/],['curtain',/штор|занавес/],['console',/консол|зеркал/],['hall',/скамь|вешал/],['fireplace',/камин/],['boiler',/бойлер(?!н)|кот(е)?л( |$)/],['kitchen',/фасад|кухн(я|ю|и)( |$)|кухонн\S* (шкаф|гарнитур|фасад)|нижн\S* (шкаф|фасад)|гарнитур/],['chair',/стул/],['dining',/стол/]];
const famList = k => FAM[k] || [k];

class House {
  constructor(geo, models) { this.g = geo; this.m = models; this.reset(); this.hist = []; }
  reset() { this.id = 1; this.items = DEFAULT.map(a => ({id: this.id++, t: a[0], x: a[1], y: a[2], r: a[3], c: a[4] || {}})); this.floor = {...FLOOR0}; this.wall = {'WC MAIN':'#ddd5c7','BAIE JOS':'#ddd5c7'}; this.finish = {}; }
  dump() { return JSON.stringify({id: this.id, items: this.items, floor: this.floor, wall: this.wall, finish: this.finish}); }
  load(s) { const d = typeof s === 'string' ? JSON.parse(s) : s; if (!d || !Array.isArray(d.items)) return false; this.id = d.id || 1e6; this.items = d.items.filter(i => T[i.t] && this.m[i.t]); this.floor = {...FLOOR0, ...d.floor}; this.wall = d.wall || {}; this.finish = d.finish || {}; return true; }
  save() { this.hist.push(this.dump()); if (this.hist.length > 60) this.hist.shift(); }
  undo() { return this.hist.length ? (this.load(this.hist.pop()), true) : false; }
  bb(t) { return FOOT[t] || [[...this.m[t].b.slice(0, 1), Math.max(this.m[t].b[1], 0), ...this.m[t].b.slice(3, 5)]]; }
  size(t) { if (FOOT[t]) { const f = FOOT[t]; return {w: Math.max(...f.map(b => b[2])) - Math.min(...f.map(b => b[0])), d: Math.max(...f.map(b => b[3])), h: this.m[t].b[5]}; } const b = this.m[t].b; return {w: b[3] - b[0], d: b[4] - Math.max(0, b[1]), h: b[5]}; }
  boxes(t, x, y, r) { const a = r * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return this.bb(t).map(q => { let X0 = 1e9, X1 = -1e9, Y0 = 1e9, Y1 = -1e9; for (const p of [[q[0], q[1]], [q[2], q[1]], [q[0], q[3]], [q[2], q[3]]]) { const u = x + p[0] * c - p[1] * s, v = y + p[0] * s + p[1] * c; X0 = Math.min(X0, u); X1 = Math.max(X1, u); Y0 = Math.min(Y0, v); Y1 = Math.max(Y1, v); } const k = Math.abs(Math.sin(2 * a)) > .2 ? (X1 - X0) * .12 : 0; return [X0 + k, Y0 + k, X1 - k, Y1 - k]; }); }
  box(t, x, y, r) { const B = this.boxes(t, x, y, r); return [Math.min(...B.map(b => b[0])), Math.min(...B.map(b => b[1])), Math.max(...B.map(b => b[2])), Math.max(...B.map(b => b[3]))]; }
  others(skip) { return this.items.filter(i => i.id !== skip && !T[i.t].f && !T[i.t].fix).flatMap(i => this.boxes(i.t, i.x, i.y, i.r)); }
  bad(i, room) { // how many things an item runs into where it stands
    const B = this.boxes(i.t, i.x, i.y, i.r); let n = B.filter(b => !this.fits(b, this.g.rooms[room].p)).length * 10; if (!T[i.t].f) { const O = this.others(i.id); for (const b of B) n += O.filter(q => House.hit(b, q)).length; } return n; }
  boxOf(i) { return this.box(i.t, i.x, i.y, i.r); }
  inside(x, y, P) { let r = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const a = P[i], b = P[j]; if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) r = !r; } return r; }
  roomAt(x, y) { for (const k in this.g.rooms) if (this.inside(x, y, this.g.rooms[k].p)) return k; return null; }
  roomOf(i) { if (i.t === 'kitchen' || i.t === 'kitchen_up') return 'KITCHEN'; const b = this.boxOf(i); return this.roomAt((b[0] + b[2]) / 2, (b[1] + b[3]) / 2); }
  inRoom(k) { return this.items.filter(i => this.roomOf(i) === k); }
  fits(b, P) { const e = 6, q = [b[0] + e, b[1] + e, b[2] - e, b[3] - e]; for (const [x, y] of [[q[0], q[1]], [q[2], q[1]], [q[0], q[3]], [q[2], q[3]], [(q[0] + q[2]) / 2, (q[1] + q[3]) / 2]]) if (!this.inside(x, y, P)) return false;
    return !P.some(p => p[0] > q[0] && p[0] < q[2] && p[1] > q[1] && p[1] < q[3]); }
  blocks(room) { // boxes that new furniture must not touch: door swings and the fixed kitchen
    const out = []; for (const o of this.g.open) if (o.k !== 'w') { const [x0, y0, x1, y1] = o.r, h = x1 - x0 > y1 - y0, d = 620; out.push(h ? [x0, y0 - d, x1, y1 + d] : [x0 - d, y0, x1 + d, y1]); }
    if (room === 'KITCHEN') out.push([4640, 7270, 7486, 8676], [6590, 6468, 7486, 8676], [5350, 4895, 6130, 6520]); return out; }
  static hit(a, b, m = 8) { return a[0] < b[2] - m && a[2] > b[0] + m && a[1] < b[3] - m && a[3] > b[1] + m; }
  edges(room) { const P = this.g.rooms[room].p; return P.map((p, i) => { const q = P[(i + 1) % P.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]), u = [(q[0] - p[0]) / L, (q[1] - p[1]) / L]; return {p, L, u, n: [-u[1], u[0]]}; }).filter(e => e.L > 200); }
  // o: {dir:[dx,dy] wanted side of the room, near:[x,y], win, door, corner, away:[nx,ny] normal of the wall to leave, skip:id}
  place(t, room, o = {}) {
    const R = this.g.rooms[room]; if (!R) return null; const D = T[t], S = this.size(t), P = R.p, others = D.f ? (D.w && t !== 'curtain' ? this.blocks(room) : []) : this.others(o.skip).concat(this.blocks(room));
    const xs = P.map(p => p[0]), ys = P.map(p => p[1]), bb = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)], cx = (bb[0] + bb[2]) / 2, cy = (bb[1] + bb[3]) / 2, span = Math.max(bb[2] - bb[0], bb[3] - bb[1]);
    let best = null; const test = (x, y, r, wall) => {
      const B = this.boxes(t, x, y, r); if (B.some(b => !this.fits(b, P) || others.some(q => House.hit(b, q)))) return; const b = B.length > 1 ? this.box(t, x, y, r) : B[0];
      const mx = (b[0] + b[2]) / 2, my = (b[1] + b[3]) / 2; let s = 0;
      if (o.dir) s -= ((mx - cx) * o.dir[0] + (my - cy) * o.dir[1]) / span * 14; if (o.near) s += Math.hypot(mx - o.near[0], my - o.near[1]) / span * 16;
      if (wall) {
        if (o.dir) s -= -(wall.n[0] * o.dir[0] + wall.n[1] * o.dir[1]) * 6; if (o.away) s += (wall.n[0] * o.away[0] + wall.n[1] * o.away[1]) * 12;
        for (const w of this.g.open) if (w.k !== 'd') { const wx = (w.r[0] + w.r[2]) / 2, wy = (w.r[1] + w.r[3]) / 2, d = Math.abs((wx - x) * wall.n[0] + (wy - y) * wall.n[1]), a = Math.abs((wx - x) * wall.u[0] + (wy - y) * wall.u[1]), len = Math.max(w.r[2] - w.r[0], w.r[3] - w.r[1]); const over = d < 400 && a < (S.w + len) / 2 - 60; if (over && S.h > w.a + 150 && !o.win && t !== 'arclamp') s += 9; if (o.win) s += over ? -6 : 0; }
        const f = [x + wall.n[0] * (S.d + 300), y + wall.n[1] * (S.d + 300)], fb = [f[0] - 250, f[1] - 250, f[0] + 250, f[1] + 250]; if (!this.inside(f[0], f[1], P)) s += 5; if (others.some(q => House.hit(fb, q))) s += 4;
        const along = (x - wall.p[0]) * wall.u[0] + (y - wall.p[1]) * wall.u[1], gap = Math.min(along, wall.L - along) - S.w / 2; if (D.corner || o.corner) s += gap / 300 * 3; else if (!o.near && !o.dir) s += /^(sofa|bed|desk|tv|art|dresser|console|fire)/.test(t) ? Math.abs(along - wall.L / 2) / 900 : gap / 2500; if (/^(sofa|bed|tv|book|wardrobe)/.test(t)) s -= Math.min(wall.L, 5000) / 2500;
      } else { if (!o.near && !o.dir) s += Math.hypot(mx - cx, my - cy) / 900; const c = [b[0] - 450, b[1] - 450, b[2] + 450, b[3] + 450]; if (!D.f) s += others.filter(q => House.hit(c, q)).length * .6; }
      if (!best || s < best.s) best = {s, x: Math.round(x), y: Math.round(y), r}; };
    if (D.w) for (const e of this.edges(room)) { const r = Math.round(Math.atan2(e.n[1], e.n[0]) * 180 / Math.PI - 90), fb = this.bb(t), l = -Math.min(...fb.map(b => b[0])), q = Math.max(...fb.map(b => b[2])); if (q + l > e.L) continue; const st = []; for (let a = l + 4; a <= e.L - q; a += 40) st.push(a); st.push(e.L - q - 4);
      // local +x runs along the wall in the direction -u when facing the room
      for (const a0 of st) { const a = a0, along = a; test(e.p[0] + e.u[0] * along + e.n[0] * 5, e.p[1] + e.u[1] * along + e.n[1] * 5, r, e); } }
    else for (let x = bb[0]; x < bb[2]; x += 100) for (let y = bb[1]; y < bb[3]; y += 100) for (const r of o.r != null ? [o.r] : [0, 90]) test(x, y, r, null);
    return best; }
  center(i) { const b = this.boxOf(i); return [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2]; }
}

// ---------------------------------------------------------------- commands
const norm = s => ' ' + s.toLowerCase().replace(/ё/g, 'е').replace(/[^a-zа-я0-9\- ]+/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
const NUM = {один:1,одну:1,два:2,две:2,три:3,четыре:4,пять:5,десять:10,пятнадцать:15,двадцать:20,тридцать:30,сорок:40,пятьдесят:50,сто:100};
function parse(text, ctx = {}) { // -> list of operations, or null when it is not clear
  let s = norm(text).replace(/ (пожалуйста|давай|допустим|ну|вот|там|здесь|тут|мне|можешь|можно|так|короче|а) (?=\S)/g, ' ').replace(/ (пожалуйста|давай|допустим|мне) /g, ' ');
  const parts = s.split(/ (?:и|потом|затем|также|плюс) (?=(?:постав|добав|убер|удал|передвин|перенес|подвин|сдвин|перестав|повер|разверн|покрас|перекрас|помен|сдела|замен|полож|повес|пол |стен|цвет|покаж))/).map(x => ' ' + x.trim() + ' ');
  const out = []; let last = {room: ctx.room || null, t: null};
  for (const p of parts) { const o = one(p, last, ctx); if (!o) return out.length ? out : null; out.push(o); if (o.room) last.room = o.room; if (o.t) last.t = o.t; }
  return out;
}
function roomIn(s) { for (const [k, re] of ROOMRE) if (re.test(s)) return k; return null; }
function stripRoom(s) { return s.replace(/ (в|во|из|на|для|при|у) (\S+ )?(ванную|ванной|ванную комнату|туалет|туалете|санузел|санузле|спальн\S+|кухн\S+|гостин\S+|кабинет\S*|офис\S*|коридор\S*|холл\S*|зал\S?|ливинг\S*|прихож\S+|утилит\S*|постирочн\S+)(?= )/g, ' ').replace(/ (нижн|главн|маленьк|больш|общ)\S* ванн(ая|ой|ую)/g, ' '); }
function itemIn(s) { let b = null; for (const [k, re] of ITEMRE) { const m = re.exec(s); if (m && (!b || m.index < b.i - 0 && !(b.i < m.index))) { if (!b) b = {t: k, i: m.index, e: m.index + m[0].length}; else if (m.index < b.i && !(b.i >= m.index && b.i < m.index + m[0].length)) b = {t: k, i: m.index, e: m.index + m[0].length}; } } return b; }
const colorIn = s => { for (const [n, re, h] of COLORS) if (re.test(s)) return {n, h}; return null; };
function floorIn(s) { return /елочк/.test(s) ? 'herring' : /клетк|шахмат/.test(s) ? 'checker' : /ковролин/.test(s) ? 'carpet' : /бетон|микроцемент/.test(s) ? 'concrete' : /террак/.test(s) ? 'terra' : /мрамор/.test(s) ? (/темн|черн/.test(s) ? 'darkmarble' : 'marble') : /орех|темн\S* (дерев|дуб|паркет|ламинат|доск)|(дерев|дуб|паркет|ламинат)\S* темн|венге/.test(s) ? 'walnut' : /дуб|дерев|паркет|ламинат|доск/.test(s) ? 'oak' : /(плитк|кафел|керамогр)/.test(s) && / сер(ый|ая|ую|ой|ым)/.test(s) ? 'grey' : /плитк|кафел|керамогр|кам(е)?н/.test(s) ? 'stone' : null; }
function where(s) { const w = {};
  if (/ (сле(?!д)|в?лев|налев)\S*/.test(s)) w.side = 'left'; if (/ (справ|в?прав|направ)\S*/.test(s)) w.side = 'right'; if (/ (сверху|вверх|дальн|вглуб|вперед)\S*/.test(s)) w.side = 'far'; if (/ (снизу|вниз|ближн|ближе|на себя)\S*/.test(s)) w.side = 'near';
  if (/(друг|противополож|напротив)\S* (сторон|стен)|на друг/.test(s)) w.side = 'other'; if (/ окн/.test(s)) w.win = 1; if (/напротив (окн)/.test(s)) { delete w.win; w.opp = 'win'; } if (/ двер/.test(s)) w.door = 1; if (/напротив двер/.test(s)) { delete w.door; w.opp = 'door'; } if (/ уг(о)?л(?!ов)/.test(s)) w.corner = 1; if (/ (центр|посередин|середин)/.test(s)) w.mid = 1; if (/ напротив (?!окн|двер|сторон|стен)/.test(s)) w.face = 1; return w; }
function dist(s) { let m = / (\d+|[а-я]+) (см|сантиметр\S*|мм|миллиметр\S*|метр\S*|м) /.exec(s); if (/полметра/.test(s)) return 500; if (!m) return / метр /.test(s) ? 1000 : /чуть|немного|слегка/.test(s) ? 150 : null; const n = /^\d/.test(m[1]) ? +m[1] : m[1] === 'на' ? 1 : NUM[m[1]]; if (!n) return null; return n * (/^(см|сант)/.test(m[2]) ? 10 : /^(мм|милл)/.test(m[2]) ? 1 : 1000); }
function one(s, last, ctx) {
  const room = roomIn(s), bare = stripRoom(s);
  if (/ (отмени|отмена|верни назад|назад|верни обратно|отменить) /.test(s) && !/повер/.test(s)) return {op: 'undo'};
  if (/ (сбрось|сбросить|все заново|как было в начале|исходн\S+) /.test(s)) return {op: 'reset'};
  if (/ (вид )?(сверху|план) /.test(s) && !/ (постав|передвин|добав|сдвин)/.test(s)) return {op: 'view', v: 'plan', room};
  if (/ изнутри|зайд|войд|войти|пройд/.test(s)) return {op: 'view', v: 'in', room: room || last.room};
  if (/ (покажи|открой|посмотр\S+|перейд\S+) /.test(s) && (room || /весь|целиком|дом|этаж/.test(s))) return {op: 'view', v: '3d', room: /весь|целиком|дом|этаж/.test(s) ? null : room};
  const st = /(темн|светл|скандинав|лофт|классич|природн|эко)\S* стил|стил\S* (темн|светл|скандинав|лофт|классич|природн|эко)|в стил\S* (\S+)/.exec(s); if (st) { const q = /темн|лофт/.test(s) ? 'dark' : /скандинав|светл/.test(s) ? 'light' : /классич/.test(s) ? 'classic' : 'nature'; return {op: 'style', v: q}; }
  const setv = / (помен|замен|сдел|постел|полож|измени|смени|хочу|постав|нужен|покрас|перекрас|пусть)/.test(s), color = colorIn(bare.replace(/стол \S*дуб/, 'стол'));
  if (/ пол(ы|а|у|ом)? /.test(s) && !/полк|полмет/.test(s)) { const v = floorIn(s); const r = /весь|везде|во всем|всюду|по всему/.test(s) ? 'ALL' : room || last.room || null; if (v) return {op: 'floor', room: r || 'ALL', v}; if (color) return {op: 'floor', room: r || 'ALL', v: color.h, vn: color.n}; if (setv) return {op: 'floorNext', room: r || 'ALL'}; }
  if (/ (стен|обо)(ы|у|а|ам|ах|и|ои)? /.test(s) && (color || /помен|измени|смени|перекрас/.test(s)) && !/ (передвин|постав|перенес|сдвин)/.test(s)) return color ? {op: 'wall', room: /весь|везде|всюду|все стены/.test(s) ? 'ALL' : room || last.room || 'ALL', v: color.h, vn: color.n} : {op: 'ask', m: 'Какого цвета сделать стены?'};
  // replace: «вместо ванны поставь душ», «замени ванну на душ», «поменяй диван на кресло»
  let m = / вместо (.+?) (?:постав\S*|сдела\S*|добав\S*|хочу|нужн\S*|давай)? ?(.*)$/.exec(bare); let A = null, Z = null;
  if (m) { A = itemIn(' ' + m[1] + ' '); Z = itemIn(' ' + m[2] + ' '); if (!Z) { Z = itemIn(bare.slice(0, m.index) + ' '); if (!A) A = itemIn(' ' + m[1] + ' ' + m[2] + ' '); } }
  else if ((m = / (?:замен|помен|смен)\S* (.+?) на (.+)$/.exec(bare))) { A = itemIn(' ' + m[1] + ' '); Z = itemIn(' ' + m[2]); if (A && !Z && color) return {op: 'color', t: A.t, room: room || last.room, v: color.h, vn: color.n}; }
  if (A && Z) return {op: 'replace', t: A.t, to: Z.t, room: room || last.room, w: where(bare)};
  const it = /верхн\S* (шкаф|фасад)|(шкаф|фасад)\S* (верх|сверху)/.test(bare) ? {t: 'kitchen_up', i: 0, e: 0} : /столешниц/.test(bare) ? null : itemIn(bare);
  if (/ (убер|удал|убрат|выкин|снес|выброс)/.test(s)) return it ? {op: 'remove', t: it.t, room: room || null, all: / (все|всю) /.test(s)} : room && / (все|всю|мебель) /.test(s) ? {op: 'clear', room} : / (его|ее|это|эту) /.test(s) ? {op: 'remove', sel: 1} : null;
  const pron = !/столешниц/.test(bare) && / (его|ее|это|эту|этот|их) /.test(s) || (!it && !!ctx.sel && !/столешниц/.test(bare));
  if (/ (передвин|перенес|подвин|сдвин|перемест|перестав|придвин|отодвин)/.test(s) && (it || pron)) { const near = it ? itemIn(bare.slice(0, it.i) .length > 3 ? bare.slice(it.e) : bare.slice(it.e)) : null; return {op: 'move', t: it && it.t, sel: !it, room: null, to: room, w: where(bare), d: dist(s), near: near && near.t}; }
  if (/ (повер|разверн)/.test(s) && (it || pron)) return {op: 'rotate', t: it && it.t, sel: !it, room, d: /180|наоборот|другую|спиной|обратн/.test(s) ? 180 : /45/.test(s) ? 45 : / (влево|против)/.test(s) ? 90 : -90};
  if (color && (it || pron) && !/ (постав|добав|установ|размест)/.test(s)) return {op: 'color', t: it && it.t, sel: !it, room: room || null, v: color.h, vn: color.n};
  if (/ (столешниц)/.test(s) && color) return {op: 'finish', m: 'marbleK', v: color.h, vn: color.n, n: 'столешница'};
  if (it && (/ (постав|добав|установ|размест|хочу|нужн|сдела|повес|полож|постел|поставить|добавить|только|давай)/.test(s) || bare.trim().split(' ').length <= 3)) { const rest = bare.slice(it.e), n = itemIn(rest), re = / (рядом с|возле|около|у|к|под|над|напротив|слева от|справа от|между) /.test(rest); return {op: 'add', t: it.t, room: room || last.room, only: / только /.test(s), more: / (еще|втор|нов)\S* /.test(s), w: where(bare), near: re && n ? n.t : null, color: color && color.h}; }
  if (it) return {op: 'select', t: it.t, room};
  return null;
}
const FLN = Object.keys(FLOORS);
const LOW = s => /^[А-Я][а-я]/.test(s) ? s[0].toLowerCase() + s.slice(1) : s;
const CAP = s => s[0].toUpperCase() + s.slice(1);
const STYLES = {dark: {n: 'тёмный лофт', fl: 'walnut', wall: '#8d857b', f: {sage: '#33363a', cream: '#4a4a4b', boucle: '#77726b', folive: '#4b4b48'}}, light: {n: 'скандинавский', fl: 'oak', wall: '#f3f1ec', f: {sage: '#dfe0db', cream: '#f4f2ed', walnut: '#c9ae8b', boucle: '#e6e4df', folive: '#a9b0a4', darkmarble: '#d8d5cf'}}, classic: {n: 'классический', fl: 'herring', wall: '#e9dfcd', f: {sage: '#26344a', cream: '#efe8da', boucle: '#e6dccb', folive: '#26344a'}}, nature: {n: 'природный', fl: 'oak', wall: '#e2dbd0', f: {}}};

// view = {right:[x,y], up:[x,y]} says where left, right, far and near are on the user's screen
function run(H, op, ctx) {
  const R = H.g.rooms, V = ctx.view || {right: [0, 1], up: [-1, 0]}, neg = v => [-v[0], -v[1]], rn = k => R[k].n;
  const dirOf = w => w.side === 'left' ? neg(V.right) : w.side === 'right' ? V.right : w.side === 'far' ? V.up : w.side === 'near' ? neg(V.up) : null;
  const find = (t, room, all) => { const L = famList(t); let c = H.items.filter(i => L.includes(i.t)); if (t === 'dining' && !c.length) c = H.items.filter(i => i.t === 'desk'); if (room) c = c.filter(i => H.roomOf(i) === room); else if (ctx.room && c.some(i => H.roomOf(i) === ctx.room)) c = c.filter(i => H.roomOf(i) === ctx.room); return all ? c : c[0] || null; };
  const openPt = (room, kind) => { const e = R[room].p, xs = e.map(p => p[0]), ys = e.map(p => p[1]), b = [Math.min(...xs) - 320, Math.min(...ys) - 320, Math.max(...xs) + 320, Math.max(...ys) + 320]; const o = H.g.open.find(o => (kind === 'win' ? o.k !== 'd' : o.k === 'd') && (o.r[0] + o.r[2]) / 2 > b[0] && (o.r[0] + o.r[2]) / 2 < b[2] && (o.r[1] + o.r[3]) / 2 > b[1] && (o.r[1] + o.r[3]) / 2 < b[3]); return o && [(o.r[0] + o.r[2]) / 2, (o.r[1] + o.r[3]) / 2]; };
  const opts = (w = {}, room, near, cur) => { const o = {}, d = dirOf(w); if (d) o.dir = d; if (w.win) { o.win = 1; o.near = openPt(room, 'win'); } if (w.door) o.near = openPt(room, 'door'); if (w.corner) o.corner = 1; if (near) { o.near = H.center(near); if (w.face) { const a = (near.r + 90) * Math.PI / 180; delete o.near; o.dir = [Math.cos(a), Math.sin(a)]; } }
    if (w.opp) { const p = openPt(room, w.opp); if (p) { const c = [0, 1].map(k => (Math.min(...R[room].p.map(q => q[k])) + Math.max(...R[room].p.map(q => q[k]))) / 2), l = Math.hypot(c[0] - p[0], c[1] - p[1]) || 1; o.dir = [(c[0] - p[0]) / l, (c[1] - p[1]) / l]; } }
    if (w.side === 'other' && cur) { const a = (cur.r + 90) * Math.PI / 180, n = [Math.cos(a), Math.sin(a)]; o.away = n; o.dir = n; } return o; };
  const pickType = (t, room) => { if (t === 'sofa') return room === 'LIVING' ? ['sofaL', 'sofaLm', 'sofa2'] : ['sofa2']; if (t === 'tv') return ['tv', 'tvflat']; if (t === 'book') return room === 'OFFICE' ? ['book27', 'book14', 'book12'] : ['book14', 'book12']; if (t === 'rug') return ['BAIE JOS', 'WC MAIN', 'UR'].includes(room) ? ['rugS'] : room === 'CORRIDOR' ? ['rugL', 'rugM'] : ['rugM', 'rugS']; if (t === 'coffee') return ['coffee1']; if (t === 'wardrobe') return ['wardrobe', 'wardrobeS']; if (t === 'plant') return ['plant', 'plantS']; if (t === 'art') return ['art2', 'art1']; if (t === 'vanity') return ['vanity', 'vanityS']; if (t === 'sofaL') return ['sofaL', 'sofaLm']; if (t === 'bed') return ['bed', 'bed1']; if (t === 'dining') return ['dining', 'table']; if (t === 'shower') return ['shower']; return [t]; };
  const sz = t => { const s = H.size(t), q = v => Math.round(v / 10) * 10; return q(s.w) + ' × ' + q(s.d) + ' мм'; };
  const put = (types, room, o, extra) => { for (const t of types) { const p = H.place(t, room, o); if (p) { const it = {id: H.id++, t, x: p.x, y: p.y, r: p.r, c: {}}; if (extra) for (const m of T[t].m) it.c[m] = extra; H.items.push(it); return it; } } return null; };
  const doors = 'двери остаются свободными';
  const guess = t => ({shower: 'BAIE JOS', bath: 'BAIE JOS', toilet: 'BAIE JOS', vanity: 'BAIE JOS', bed: 'MAIN ROOM', bed1: 'OFFICE', nightstand: 'MAIN ROOM', wardrobe: 'MAIN ROOM', dtable: 'MAIN ROOM', dresser: 'MAIN ROOM', desk: 'OFFICE', ochair: 'OFFICE', book: 'OFFICE', dining: 'KITCHEN', stool: 'KITCHEN', washer: 'UR', hall: 'CORRIDOR', console: 'CORRIDOR'}[t] || 'LIVING');
  const target = () => op.id ? H.items.find(i => i.id === op.id) : op.sel ? H.items.find(i => i.id === ctx.sel) : find(op.t, op.room);
  const no = m => ({ok: false, m});
  const before = H.dump(), done = (m, x = {}) => { H.hist.push(before); if (H.hist.length > 60) H.hist.shift(); return {ok: true, m, ...x}; }, fail = m => { H.load(before); return no(m); };
  switch (op.op) {
    case 'undo': return H.undo() ? {ok: true, m: 'Вернула как было.'} : no('Отменять больше нечего.');
    case 'reset': H.reset(); return done('Вернула исходный дизайн. «Отмени» вернёт твои правки.');
    case 'ask': return no(op.m);
    case 'view': return {ok: true, m: op.room ? rn(op.room) : 'Весь этаж', view: op.v, room: op.room || ''};
    case 'select': { const i = find(op.t, op.room); return i ? {ok: true, m: CAP(T[i.t].n) + '. Скажи, что сделать: передвинуть, повернуть, убрать или перекрасить.', sel: i.id} : no('Такого предмета сейчас нет. Скажи «поставь…».'); }
    case 'floor': case 'floorNext': { const L = op.room === 'ALL' ? Object.keys(R) : [op.room]; let v = op.v; if (op.op === 'floorNext') v = FLN[(FLN.indexOf(H.floor[L[0]]) + 1) % FLN.length]; for (const k of L) H.floor[k] = v; return done('Пол: ' + (FLOORS[v] || op.vn || 'новый цвет') + (op.room === 'ALL' ? ' на всём этаже.' : ', ' + LOW(rn(op.room)) + '.') + (op.op === 'floorNext' ? ' Скажи «поменяй пол» ещё раз или назови материал.' : ''), {room: op.room === 'ALL' ? undefined : op.room}); }
    case 'wall': { for (const k of op.room === 'ALL' ? Object.keys(R) : [op.room]) H.wall[k] = op.v; return done('Стены: ' + (op.vn || 'новый цвет') + (op.room === 'ALL' ? ' на всём этаже.' : ', ' + LOW(rn(op.room)) + '.'), {room: op.room === 'ALL' ? undefined : op.room}); }
    case 'finish': H.finish[op.m] = op.v; return done(CAP(op.n || 'отделка') + ': ' + (op.vn || 'новый цвет') + '.', {room: 'KITCHEN'});
    case 'style': { const s = STYLES[op.v]; if (!s) return no('Такого стиля нет.'); H.finish = {...s.f}; for (const k in R) { H.wall[k] = s.wall; if (['MAIN ROOM', 'LIVING', 'OFFICE'].includes(k)) H.floor[k] = s.fl; } return done('Стиль: ' + s.n + '.'); }
    case 'clear': H.items = H.items.filter(i => T[i.t].fix || H.roomOf(i) !== op.room); return done(rn(op.room) + ': убрала всю мебель.', {room: op.room});
    case 'color': { const i = target(); if (!i) return no('Не нашла этот предмет. Назови комнату или поставь его.'); const same = op.sel || i.t === 'kitchen' ? [i] : find(op.t, H.roomOf(i), true); for (const k of same) for (const m of T[k.t].m) k.c[m] = op.v; return done(CAP(T[i.t].n) + ': ' + (op.vn || 'новый цвет') + '.', {sel: i.id, room: H.roomOf(i)}); }
    case 'remove': { const i = target(); if (!i) return no('Не нашла, что убрать. Назови комнату.'); if (i.t === 'kitchen') return no('Кухню целиком не убираю: на ней держится планировка. Могу поменять цвет фасадов.'); const L = op.all ? find(op.t, op.room, true) : [i]; const r = H.roomOf(i); H.items = H.items.filter(k => !L.includes(k)); return done('Убрала: ' + T[i.t].n + (L.length > 1 ? ' (' + L.length + ')' : '') + ', ' + LOW(rn(r)) + '.', {room: r}); }
    case 'rotate': { const i = target(); if (!i || T[i.t].fix) return no('Не нашла, что повернуть.'); const c = H.center(i), n = {...i, r: i.r + op.d}, k = H.center(n); n.x += c[0] - k[0]; n.y += c[1] - k[1]; const rm = H.roomOf(i); if (H.bad(n, rm) > H.bad(i, rm)) { return no('Так ' + T[i.t].n + ' не поворачивается: упирается в стену или мебель. Можно передвинуть к другой стене.'); } Object.assign(i, {x: Math.round(n.x), y: Math.round(n.y), r: n.r}); return done('Повернула: ' + T[i.t].n + '.', {sel: i.id, room: rm}); }
    case 'move': { const i = target(); if (!i || T[i.t].fix) return no('Не нашла, что передвинуть.'); const rm = op.to || H.roomOf(i), w = op.w || {}, d = dirOf(w);
      if (op.d && d) { const a = Math.abs(d[0]) > Math.abs(d[1]) ? [Math.sign(d[0]), 0] : [0, Math.sign(d[1])]; let n = {...i, x: i.x + a[0] * op.d, y: i.y + a[1] * op.d}; const q = H.bad(n, rm), q0 = H.bad(i, rm); if (q > q0) return no(q - q0 >= 10 ? 'Там стена: на ' + op.d / 10 + ' см не сдвигается.' : 'Мешает другая мебель.'); Object.assign(i, {x: n.x, y: n.y}); return done('Сдвинула ' + T[i.t].n + ' на ' + op.d / 10 + ' см.', {sel: i.id, room: rm}); }
      const nr = op.near && find(op.near, rm); if (!d && !nr && !Object.keys(w).length && !op.to) return no('Куда передвинуть? Например: «к окну», «влево на 30 сантиметров», «на другую сторону», «в угол».');
      const o = opts(w, rm, nr, i); o.skip = i.id; const p = H.place(i.t, rm, o); if (!p) return no(CAP(T[i.t].n) + ' (' + sz(i.t) + ') туда не помещается.'); if (Math.hypot(p.x - i.x, p.y - i.y) < 60 && p.r === i.r) return no('Там нет свободного места: мешает другая мебель или дверь.'); Object.assign(i, {x: p.x, y: p.y, r: p.r}); return done('Переставила: ' + T[i.t].n + ', ' + LOW(rn(rm)) + '.', {sel: i.id, room: rm}); }
    case 'replace': { const i = find(op.t, op.room) || find(op.t); if (!i || T[i.t].fix) return no('Не нашла, что заменить.'); const rm = H.roomOf(i), c = H.center(i); H.items = H.items.filter(k => k !== i); const o = opts(op.w, rm, null, i); if (!o.near && !o.dir) o.near = c; const n = put(pickType(op.to, rm), rm, o); if (!n) return fail('Вместо этого не помещается: ' + T[pickType(op.to, rm)[0]].n + ', нужно ' + sz(pickType(op.to, rm)[0]) + '.'); return done('Вместо «' + T[i.t].n + '» теперь ' + T[n.t].n + ', ' + sz(n.t) + '.', {sel: n.id, room: rm}); }
    case 'add': { const rm = op.room || guess(op.t); if (['kitchen', 'kitchen_up'].includes(op.t)) return no('Кухня уже стоит. Могу поменять цвет фасадов: «сделай кухню синей».'); if (op.t === 'fireplace' && find('fireplace')) return no('Камин уже есть в гостиной.');
      if (!op.only && !op.more && ['toilet', 'vanity', 'bath', 'shower', 'tv', 'bed', 'desk', 'dining', 'washer', 'boiler', 'sofaL'].includes(op.t)) { const have = H.inRoom(rm).find(i => famList(op.t).includes(i.t)); if (have) { if (op.near || Object.keys(op.w || {}).length) return run(H, {op: 'move', t: have.t, id: have.id, to: rm, w: op.w, near: op.near, d: op.d}, ctx); return no(CAP(T[have.t].n) + ' там уже есть. Скажи, куда передвинуть, или «поставь ещё».'); } }
      let gone = []; if (op.only) { const fam = op.t === 'shower' || op.t === 'bath' ? FAM.bath : famList(op.t); gone = H.inRoom(rm).filter(i => fam.includes(i.t)); H.items = H.items.filter(i => !gone.includes(i)); }
      const nr = op.near && find(op.near, rm), o = opts(op.w, rm, nr, null), ty = pickType(op.t, rm); if (op.only && gone[0] && !o.near && !o.dir) o.near = H.center(gone[0]); const n = put(ty, rm, o, op.color);
      if (!n) { const b = (op.t === 'shower' || op.t === 'bath') && H.inRoom(rm).find(i => FAM.bath.includes(i.t)); return fail(CAP(T[ty[ty.length - 1]].n) + ' (' + sz(ty[ty.length - 1]) + ') не помещается в комнату «' + rn(rm) + '».' + (b ? ' Скажи «поставь вместо: ' + T[b.t].n + '», и я заменю.' : ' Убери что-нибудь или выбери другую комнату.')); }
      return done((gone.length ? 'Убрала: ' + gone.map(i => T[i.t].n).join(', ') + '. ' : '') + 'Поставила: ' + T[n.t].n + ', ' + sz(n.t) + ', ' + LOW(rn(rm)) + '.', {sel: n.id, room: rm}); }
  }
  return no('Этого я пока не умею.');
}
root.HOUSE = {T, FAM, FLOORS, COLORS, House, parse, run, FLOOR0};
if (typeof module !== 'undefined') module.exports = root.HOUSE;
})(typeof window !== 'undefined' ? window : globalThis);
