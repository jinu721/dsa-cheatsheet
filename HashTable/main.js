
class HashTable{
     constructor(size=10){
        this.keyMap = new Array(size); // []
     }
     //'fnjdnd','jinan'
     _hash(key){
        let hash = 0;
        let PRIME = 31;
        for(let char of key){
            hash = (hash*PRIME+char.charCodeAt(0))%this.keyMap.length;
        }
        return hash;
     }
     // [['fnjdnd','jinan']]
     set(key,value){
        let index = this._hash(key);
        console.log(index)
        if(!this.keyMap[index]){
            this.keyMap[index] = [];
        }
        this.keyMap[index].push([key,value]);
     }
     get(key){   
        let index = this._hash(key);
        if(this.keyMap[index]){
            for(let pair of this.keyMap[index]){
                if(pair[0]===key){
                    return pair[1];
                }
            }
        }
        return undefined;
     }
     keys(){
        let keys = [];
        for(let bucket of this.keyMap){
            if(bucket){
                for(let key of bucket){
                    keys.push(key[0]);
                }
            }
        }
        return keys;
     }
     values(){
        let values = [];
        for(let bucket of this.keyMap){
            if(bucket){
                for(let key of bucket){
                    values.push(key[1]);
                }
            }
        }
        return values;
     }
}

const myMap = new HashTable();


myMap.set('name','jinan');

console.log(myMap);

console.log(myMap.get('name'))




class HashTable{
    constructor(size=6){
        this.table = new Array(size);
        this.count = 0;
    }
    _hash(key){
        let index = 0;
        let PRIME = 31;
        for(let char of key){
            index = (index*PRIME+char.charCodeAt(0)) % this.table.length;
        }
        return index;
    }
    _hash2(key){
        let index = 0;
        let PRIME = 37;
        for(let char of key){
            index = (index*PRIME+char.charCodeAt(0)) % this.table.length;
        }
        return index === 0 ? 1 : index;
    }
    _loadFactor(){
        return this.count/this.table.length
    }
    _rehash(){
        const newTable = new Array(this.table.length*2);
        for(let item of this.table){
            if(item){  
               newTable.push(item.key,item.value);
            }
        }
        this.table = newTable;
    }
    set(key,value){
        if(this._loadFactor()>=0.7){
            this._rehash();
        }
        let index = this._hash(key);
        let hashed = this._hash2(key);
        let i = 1;
        while(this.table[index]&&this.table[index].key!==key){
            index = (index+i*hashed) % this.table.length;
            i++;
        }
        this.count++;
        this.table[index] = {key,value}
    }
    remove(key){
        let index = this._hash(key);
        let hashed = this._hash2(key);
        let start = index;
        let i =1;
        while(this.table[index]){
            if(this.table[index].key===key){
                this.count--;
                this.table[index] = null;
                return;
            }
            index = (index+i*hashed) % this.table.length;
            i++;
            if(start===index) break;
        }
        return undefined;
    }
}

const newTable = new HashTable();

newTable.set("name","fayis")
newTable.set("eman","hii")
newTable.set("emand","hii")
newTable.set("emanhhd","hii")

// newTable.remove("eman")

console.log(newTable)









