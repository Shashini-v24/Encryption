class myArray{
    #items;

    constructor(...values){
        this.#items=values;
    }


    // mySort(){
    //     let count=0;
    //     for(let item of this.#items){
    //         count++;
    //     }

    //     for (let i=0; i<count; i++){
    //         for (let j=0; j<count-1; j++){
    //             if (this.#items[j]> this.#items[j+1]){
    //                 let temp = this.#items[j];
    //                 this.#items[j] = this.#items[j+1];
    //                 this.#items[j+1] =temp;
    //             }
    //         }
    //     }

    //     return this.#items;
    // }



    myJoin(separator){
        if (separator == undefined){
            separator =",";
        }

        let count=0;
        for(let item of this.#items){
            count++;
        }

        let result="";
        for (let i=0; i<count; i++){
            result+=this.#items[i];

            if (i< count-1){
                result+=separator;
            }

        }

        return result;

    }


    mySum(){
        let total=0;
        for (let item of this.#items){
            total+=item;
        }
        return total;
    }


    myClear(){
        this.#items =[];
        return this.#items;
    }


    myIsEmpty(){
        let count=0;
        for(let item of this.#items){
            count++;
        }
        return count==0;
    }


    mySwap(value1,value2){
        let temp =this.#items[value1];
        this.#items[value1] = this.#items[value2];
        this.#items[value2] = temp;

        return this.#items;
    }

}




class myString{
    #value;

    constructor(...values){
        this.#value=values;
    }

    myRepeat(count){
        let result="";
        for (let i=0; i<count; i++){
            result+=this.#value;
        }
        return result;
    }

    myStartsWith(letter){
        for (let i=0; i< letter.length; i++){
            if (this.#value[i]!==letter[i]){
                return false;
            }
        }
        return true;
    }

    myEndsWith(letter){
       if (letter.length>this.#value.length){
        return false;
       }

       let startIndex = this.#value.length - letter.length;

       for (let i=0; i<letter.length; i++){
        if (this.#value[startIndex+i]!==letter[i]){
            return false;
        }
       }
       return true;
    }

    myTrim(letter){
        let startIndex=0;
        let endIndex=this.#value.length-1;

        while (this.#value[startIndex]===letter){
            startIndex++;
        }

        while (this.#value[endIndex]===letter){
            endIndex--;
        }

        let result="";
        for (let i=startIndex; i<=endIndex; i++){
            result+=this.#value[i];
        }
        return result;
    }
    

}

class myMath{

    #value;

    constructor(...values){
        this.#value=values;
    }


    myFloor(){
        if (this.#value>=0){
            let int =0;
            while(int+1<=this.#value){
                int++;
            }
            return int;
        } else{
            let int=0;
            while (int>this.#value){
                int--
            }
            return int;
        }

    }


    myCeil(){
        if (this.#value>=0){
            let int =0;
            while(int<this.#value){
                int++;
            }
            return int;
        } else{
            let int=0;
            while (int-1>=this.#value){
                int--
            }
            return int;
        }

    }


    myRound(){
        let num = this.#value +0.5;

        if (num>=0){
            let int =0;
            while(int+1<=num){
                int++;
            }
            return int;
        } else{
            let int=0;
            while (int>num){
                int--
            }
            return int;
        }


    }

    


}


const arr= new myArray(10,50,30);
// console.log(arr.mySort());
console.log(arr.myJoin());
console.log(arr.mySum());
console.log(arr.myClear());
// console.log(arr.myIsEmpty());

// console.log(arr.mySwap(20,30));


const input = new myString("Hi");
console.log(input.myRepeat(3));
console.log(input.myStartsWith("H"));
console.log(input.myEndsWith("h"));
console.log(input.myTrim("i"));

const number = new myMath(3);
const number1 = new myMath(3.7);

console.log(number.myFloor());
console.log(number.myCeil());
console.log(number1.myRound());

