// SEPARATE CHAINING 

class HashTableSeparateChaining{
  constructor(size = 10){
    this.table = new Array(size).fill(null).map(()=>[]);
  }
  _hash(key){
    key = String(key);
    let index = 0;
    let PRIME = 31;
    for(let char of key){
      index = (index*PRIME+char.charCodeAt(0)) % this.table.length;
    }
    return index;
  }
  set(key,value){
    let index = this._hash(key);
    if(this.table[index]){
      for(let pair of this.table[index]){
        if(pair[0] === key){
          pair[1] = value;
          return;
        }
      }
    }
    this.table[index].push([key,value]);
  }
  get(key){
    let index = this._hash(key);
    if(this.table[index]){
      for(let pair of this.table[index]){
        if(pair[0] === key){
          return pair[1];
        }
      }
    }
    return null;
  }
  remove(key){
    let index = this._hash(key);
    if(this.table[index]){
      for(let i = 0; i< this.table[index].length; i++){
        if(this.table[index][i][0] === key){
          this.table[index].splice(i,1);
          return true;
        }
      }
    }
    return false;
  }
}

const superateChain = new HashTableSeparateChaining();

superateChain.set("name","jinan");
superateChain.set("age",18);
superateChain.set("name","sam");

console.log(superateChain.remove("name"));

console.log(superateChain.table);


// LINEAR PROBING


class HashTableLinearProbing{
  constructor(size = 10){
    this.table = new Array(size).fill(null);
  }
  _hash(key){
    key = String(key);
    let index = 0;
    let PRIME = 31;
    for(let char of key){
      index = (index*PRIME+char.charCodeAt(0)) % this.table.length;
    }
    return index;
  }
  set(key,value){
    let index = this._hash(key);
    while(this.table[index] !== null && this.table[index] !== "DELETED"){
      if(this.table[index][0] === key){
        this.table[index][1] = value; 
        return;
      }
      index = (index + 1) % this.table.length;
    }
    this.table[index] = [key,value];
  }
  get(key){
    let index = this._hash(key);
    while(this.table[index] !== null && this.table[index] !== "DELETED"){
      if(this.table[index][0] === key){
        return this.table[index][1];
      }
      index = (index + 1) % this.table.length;
    }
    return null;
  }
  remove(key){
    let index = this._hash(key);
    while(this.table[index] !== null){
      if(this.table[index] !== "DELETED" && this.table[index][0] === key){
        this.table[index] = "DELETED";
        return true;
      }
      index = (index + 1) % this.table.length;
    }
    return false;
  }
}

const linearProbing = new HashTableLinearProbing();

linearProbing.set("name","jinan");
linearProbing.set("age",18);
linearProbing.set("name","sam");

console.log(linearProbing.remove("name"));
console.log(linearProbing.remove("age"));

console.log(linearProbing.table);


// QUADRATIC PROBING


class HashTableQuadraticProbing{
  constructor(size = 10){
    this.table = new Array(size).fill(null);
  }
  _hash(key){
    key = String(key);
    let index = 0;
    let PRIME = 31;
    for(let char of key){
      index = (index*PRIME+char.charCodeAt(0)) % this.table.length;
    }
    return index;
  }
  set(key,value){
    let index = this._hash(key);
    let i = 1;
    while(this.table[index] !== null && this.table[index] !== "DELETED"){
      if(this.table[index][0] === key){
        this.table[index][1] = value; 
        return;
      }
      index = (index + i * i) % this.table.length;
      i++;
    }
    this.table[index] = [key,value];
  }
  get(key){
    let index = this._hash(key);
    let i = 1;
    while(this.table[index] !== null && this.table[index] !== "DELETED"){
      if(this.table[index][0] === key){
        return this.table[index][1];
      }
      index = (index + i * i) % this.table.length;
      i++;
    }
    return null;
  }
  remove(key){
    let index = this._hash(key);
    let i = 1;
    while(this.table[index] !== null){
      if(this.table[index] !== "DELETED" && this.table[index][0] === key){
        this.table[index] = "DELETED";
        return true;
      }
      index = (index + i * i) % this.table.length;
      i++;
    }
    return false;
  }
}

const QuadraticProbing = new HashTableQuadraticProbing();

QuadraticProbing.set("name","jinan");
QuadraticProbing.set("age",18);
QuadraticProbing.set("name","sam");

console.log(QuadraticProbing.remove("name"));
console.log(QuadraticProbing.remove("age"));

console.log(QuadraticProbing.table);


// DOUBLE HASHING

class HashTableDoubleHashing{
  constructor(size = 10){
    this.table = new Array(size).fill(null);
  }
  _hash(key){
    key = String(key);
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
      index = (index*PRIME+char.charCodeAt(0)) % (this.table.length - 3);
    }
    return index === 0 ? 1 : index;
  }
  set(key,value){
    let index = this._hash(key);
    let hash = this._hash2(key);
    let i = 1;
    while(this.table[index] !== null && this.table[index] !== "DELETED"){
      if(this.table[index][0] === key){
        this.table[index][1] = value; 
        return;
      }
      index = (index + i * hash) % this.table.length;
      i++;
    }
    this.table[index] = [key,value];
  }
  get(key){
    let index = this._hash(key);
    let hash = this._hash2(key);
    let i = 1;
    while(this.table[index] !== null && this.table[index] !== "DELETED"){
      if(this.table[index][0] === key){
        return this.table[index][1];
      }
      index = (index + i * hash) % this.table.length;
      i++;
    }
    return null;
  }
  remove(key){
    let index = this._hash(key);
    let hash = this._hash2(key);
    let i = 1;
    while(this.table[index] !== null){
      if(this.table[index] !== "DELETED" && this.table[index][0] === key){
        this.table[index] = "DELETED";
        return true;
      }
      index = (index + i * hash) % this.table.length;
      i++;
    }
    return false;
  }
}

const DoubleHashing = new HashTableDoubleHashing();

DoubleHashing.set("name","jinan");
DoubleHashing.set("age",18);
DoubleHashing.set("name","sam");

console.log(DoubleHashing.remove("name"));
console.log(DoubleHashing.remove("age"));

console.log(DoubleHashing.table);


// REHASHING


class HashTable{
  constructor(size = 10){
    this.table = new Array(size).fill(null);
    this.count = 0;
  }
  _hash(key){
    key = String(key);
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
      index = (index*PRIME+char.charCodeAt(0)) % (this.table.length - 3);
    }
    return index === 0 ? 1 : index;
  }
  _loadfactor(){
    return this.count / this.table.length;
  }
  _rehash(){
    let oldTable = this.table;
    let newTable = new HashTable(this.table.length*2);
    for(let item of oldTable){
      if(item && item !== "DELETED"){
        newTable.set(item[0],item[1]);
      }
    }
    this.table = newTable.table;
    this.count = newTable.count;
  }
  set(key,value){
    if(this._loadfactor() > 0.7){
      this._rehash();
    }
    let index = this._hash(key);
    let hash = this._hash2(key);
    let i = 1;
    while(this.table[index] !== null && this.table[index] !== "DELETED"){
      if(this.table[index][0] === key){
        this.table[index][1] = value; 
        return;
      }
      index = (index + i * hash) % this.table.length;
      i++;
    }
    this.count++;
    this.table[index] = [key,value];
  }
  get(key){
    let index = this._hash(key);
    let hash = this._hash2(key);
    let i = 1;
    while(this.table[index] !== null && this.table[index] !== "DELETED"){
      if(this.table[index][0] === key){
        return this.table[index][1];
      }
      index = (index + i * hash) % this.table.length;
      i++;
    }
    return null;
  }
  remove(key){
    let index = this._hash(key);
    let hash = this._hash2(key);
    let i = 1;
    while(this.table[index] !== null){
      if(this.table[index] !== "DELETED" && this.table[index][0] === key){
        this.table[index] = "DELETED";
        this.count--;
        return true;
      }
      index = (index + i * hash) % this.table.length;
      i++;
    }
    return false;
  }
}

const table = new HashTable();

table.set("name","jinan");
table.set("age",18);
table.set("name","sam");

console.log(table.remove("name"));
console.log(table.remove("age"));

console.log(table.table);




