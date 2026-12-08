// Task 9: shoppingList (Hard)
// Keep a list that only your functions can change.
//
// - makeList() returns an object with add(item), count() and getAll().
// - The array is a variable inside makeList.
// - getAll() returns a copy of the array. Use slice().
// - Add "Milk" and "Bread". Log count().
// - Take a copy with getAll(), push "Eggs" into the copy, then log count() again and log getAll().
//
// Expected result:
// 2
// 2
// ["Milk", "Bread"]

// your code
 
function makeList(){
    const items= []

    return {
        add(item){
            items.push(item);
        },
        counter(){
            return items.length;

        },
        getAll(){
            return items.slice();
        }
    };
}

const list = makeList();
list.add("Milk");
list.add("Bread");
console.log(list.counter());

const copy = list.getAll();
copy.push("Eggs");
console.log(list.counter());
console.log(list.getAll());