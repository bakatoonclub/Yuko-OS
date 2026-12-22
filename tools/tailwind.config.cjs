const colors=['slate','gray','red','orange','amber','yellow','lime','green','emerald','teal','cyan','sky','blue','indigo','violet','purple','fuchsia','pink','rose'];
const safelist=[];
for(const prefix of ['bg','text','border']) for(const color of colors) for(const shade of [300,400,500,600]) {
 safelist.push(`${prefix}-${color}-${shade}`);
 for(const opacity of [10,15,20,25,30,40,50]) safelist.push(`${prefix}-${color}-${shade}/${opacity}`);
}
module.exports={content:['./index.html'],safelist,theme:{extend:{}},plugins:[]};
