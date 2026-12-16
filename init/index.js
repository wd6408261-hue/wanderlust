const mongoose=require("mongoose");
const initData=require("./data.js");
const Listing=require("../models/listing.js");

mongoURL="mongodb://127.0.0.1:27017/wanderlust";

main()
   .then(()=>{
    console.log("connected to DB");
   })
   .catch((err)=>{
    console.log(err)
   });

async function main(){
    await mongoose.connect(mongoURL);
}

const initDB=async()=>{
    await Listing.deleteMany({});
    initData.data=initData.data.map((obj)=>({...obj,owner:'6b1818ad443c034cae8d3d38'}))
    await Listing.insertMany(initData.data);
    console.log("Data was intialized");
}

initDB();