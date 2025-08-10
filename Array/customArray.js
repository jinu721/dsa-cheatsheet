class MyArray {
    constructor() {
        this.length = 0;
        this.data = {};
    }

    insert(value) {
        this.data[this.length++] = value;
        return this.length;
    }

    access(index) {
        return this.data[index];
    }

    remove() {
        delete this.data[this.length - 1];
        this.length--;
    }

    slide() {
        for (let i = 0; i < this.length; i++) {
            this.data[i] = this.data[i + 1];
        }
        delete this.data[this.length - 1];
        this.length--;
    }

    erase(index) {
        for (let i = index; i < this.length - 1; i++) {
            this.data[i] = this.data[i + 1];
        }
        delete this.data[this.length - 1];
        this.length--;
    }

    transform(callback) {
        let newArray = new MyArray();
        for (let i = 0; i < this.length; i++) {
            let transformedValue = callback(this.data[i], i, this.data);
            newArray.insert(transformedValue);
        }
        return newArray;
    }
    select(callback){
        const newArray = new MyArray();
        for(let i=0;i<this.length;i++){
            const filteredValue = callback(this.data[i],i,this.data);
            newArray.insert(filteredValue);
        }
        return newArray;
    }
}


const array = new MyArray();

array.insert(10)
array.insert(11)
array.insert(15)
array.insert(18)


const data = array.select(data=>typeof data === "number")

console.log(data)


// const val = [1,'hi',4,'4'].find((x)=> typeof x === "number")

// console.log(val)

