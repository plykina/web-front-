const collection = [];

function add(key, value) {
    if (!key || !value) return;

    for (const [k, v] of collection) {
        if (k.toLowerCase() === key.toLowerCase() ||
            v.toLowerCase() === value.toLowerCase()) {
            console.log('DUPLICATE');
            return;
        }
    }

    collection.push([key, value]);

    for (const [k, v] of collection) {
        console.log(`${k}-${v}`);
    }
}

add('ru', 'russia');     
add('ru', 'россия');      
add('rf', 'russia');      
add('RU', 'Russia');     
add('su', 'ussr');       
add('', undefined);       
add('russia', 'ru');    
