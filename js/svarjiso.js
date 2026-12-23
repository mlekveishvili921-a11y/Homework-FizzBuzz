let playAgain = true;
while (playAgain) {
    let answer = prompt('რამდენამდე ვითამაშოთ? (1–100)');
    let limit = Number(answer);

    while (answer !== null && !(limit >= 1 && limit <= 100)) {
        answer = prompt('ჩაწერე რიცხვი 1-დან 100-მდე:');
        limit = Number(answer);
    }

    if (answer === null) {
        // დათვლას არ ვიწყებთ
        console.log('თამაში გაუქმდა');
        alert("თამაში გაუქმდა");
    } else {
        let fizz = 0;
        let buzz = 0;
        let fizzBuzz = 0;
        let countWord = 0;
        let countNumber = 0;
        let skipped = 0;
        let line = '';

        for (let i = 1; i <= limit; i++) {
            let current;

            if(i%7===0){
                skipped++;
                continue;
            } else if (i % 3 === 0 && i % 5 === 0) {
                current = 'FizzBuzz';
                fizzBuzz++;
                countWord++;
            } else if (i % 3 === 0) {
                current = 'Fizz';
                fizz++;
                countWord++;
            } else if (i % 5 === 0) {
                current = 'Buzz';
                buzz++;
                countWord++;
            } else {
                current = i;
                countNumber++;
            }

            // თითო ხაზზე ბეჭდვა
            console.log(current);

            // ბონუსი
            if (line !== '') {
                line += ', ';
            }
            line += current;
        }

        console.log(line);
        console.log(`Fizz:${fizz}, Buzz:${buzz}, FizzBuzz:${fizzBuzz}`);
        console.log(`გამოტოვებულია 7-ის ჯერადი: ${skipped}`);
        alert(`თამაში დასრულდა: ${limit} რიცხვი, ${countWord} სიტყვა`);
    }
    // თამაშის ბოლოს
    playAgain = confirm('კიდევ ვითამაშოთ?');
}


