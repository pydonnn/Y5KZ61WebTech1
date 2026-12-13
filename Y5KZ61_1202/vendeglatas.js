// Futtatás: mongosh vendeglatas vendeglatas.js (friss, importált adatbázison)
const database = db.getSiblingDB('vendeglatas');
const ettermek = database.ettermek;
const szakacsok = database.szakacsok;
function show(label, value) { print(label); printjson(value); }
// 1c
show('1c Éttermek', ettermek.find().toArray());
show('1c Szakácsok', szakacsok.find().toArray());
show('1c Beszúrás', ettermek.insertOne({nev:'Minta Etterem',varos:'Miskolc',cim:{utca:'Minta',hazszam:'1'},csillag:4,specialitasok:['magyar']}));
show('1c Beszúrás', szakacsok.insertOne({nev:'Minta Szakacs',reszleg:'Saucier',eletkor:32,fizetes:400000,etterem_nev:'Minta Etterem',vegzettsegek:['Szakkozepiskola']}));
// 2 DQL/DML
show('2a', ettermek.find({}, {_id:0,nev:1,csillag:1}).toArray());
show('2b', ettermek.find({csillag:{$gte:4}}).toArray());
show('2c', ettermek.find({$or:[{varos:'Budapest'},{csillag:5}]}).toArray());
show('2d', ettermek.find().sort({csillag:-1,nev:1}).limit(3).toArray());
show('2e', szakacsok.find({eletkor:{$gte:25,$lte:40}}).toArray());
show('2f', ettermek.updateOne({nev:'Trofea'},{$set:{csillag:5}}));
show('2g', ettermek.updateOne({nev:'Gundel'},{$push:{specialitasok:'desszert'}}));
show('2h', ettermek.deleteMany({csillag:{$lt:3}}));
// 3 Indexek
show('3a',ettermek.find({nev:'Gundel'}).explain('executionStats'));
show('3b',ettermek.createIndex({nev:1}));
show('3c',ettermek.find({nev:'Gundel'}).explain('executionStats'));
show('3d',ettermek.createIndex({varos:1,csillag:-1}));
show('3e',ettermek.getIndexes());
show('3e',ettermek.dropIndex('nev_1'));
// 4 aggregáció
show('4a',ettermek.aggregate([{$group:{_id:'$varos',darab:{$sum:1},atlag:{$avg:'$csillag'}}},{$sort:{darab:-1,_id:1}}]).toArray());
show('4b',szakacsok.aggregate([{$unwind:'$vegzettsegek'},{$group:{_id:'$vegzettsegek',darab:{$sum:1}}},{$sort:{darab:-1,_id:1}}]).toArray());
show('4c',szakacsok.aggregate([{$lookup:{from:'ettermek',localField:'etterem_nev',foreignField:'nev',as:'etterem'}},{$unwind:'$etterem'},{$match:{'etterem.csillag':{$gte:4}}},{$project:{_id:0,nev:1,etterem_nev:1,'etterem.csillag':1}}]).toArray());
// 5 legidősebb szakács éttermenként
show('5',szakacsok.aggregate([{$sort:{eletkor:-1,nev:1}},{$group:{_id:'$etterem_nev',nev:{$first:'$nev'},eletkor:{$first:'$eletkor'}}},{$sort:{_id:1}}]).toArray());
