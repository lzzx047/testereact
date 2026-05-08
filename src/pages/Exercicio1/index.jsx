import { useState } from 'react'
import './style.css'
function Exercicio1() {
    const [numero1, setNumero1] = useState("")
    const [numero2, setNumero2] = useState("")
    const [resultado, setResultado] = useState()


    function conta(event) {
        event.preventDefault()
        console.log()
        setResultado(Number(numero1) * Number(numero2))

    }


    return (
        <>

            <form onSubmit={conta}>
                <label>digite um numero for me:</label>
                <input
                    type="text"
                    value={numero1}
                    onChange={(event) => setNumero1(event.target.value)}
                />
                <label>digite outro numero:</label>
                <input
                    type="text"
                    value={numero2}
                    onChange={(event) => setNumero2(event.target.value)}

                />
                <label>aperte no botão e receba o resultado</label>
                <button type='submit'>somar</button>
            </form>
            <p>
                {resultado}
            </p>
        </>
    )
}
export default Exercicio1