const axios = require('axios')

async function main(){
    let requests = []

    for(let i=0; i<10000; i++){
        requests.push(
            axios.post(
                'http://localhost:3000/like',
                {
                    userid: `${i}`,
                    postid: '1'
                }
            )
        )
    }

    await Promise.all(requests)

    console.log("done")
}

main()