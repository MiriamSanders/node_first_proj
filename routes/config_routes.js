const index=require('./index');
const products=require('./products');   
const vip=require('./vip');
const country=require('./country');
exports.routesInit=(app)=>{
    app.use('/',index);
    app.use('/products',products);
    app.use('/vip',vip);
    app.use('/countries', country);

}