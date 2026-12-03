async function demo()   {
    const bcrypt = require('bcrypt')
    const pass="Azeem@123"
    const hashpass= await bcrypt.hash(pass, 10)
    console.log(pass)
    console.log(hashpass)

    const isMatch= await bcrypt.compare(pass, hashpass)
    console.log(isMatch)

}
demo()