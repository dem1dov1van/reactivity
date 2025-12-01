const goReactivity1 = () => {
    console.log('goReactivity')
    const data = {
        counter: 0
    }

    const inc1 = document.querySelector('#inc1')
    const dbl1 = document.querySelector('#dbl1')
    const res1 = document.querySelector('#res1')

    const increment1 = () => {
        data.counter++
        updateView()
    }

    const double1 = () => {
        data.counter = data.counter * 2
        updateView()
    }

    const updateView = () => {
        res1.innerText = data.counter
    }

    inc1.addEventListener('click', increment1)
    dbl1.addEventListener('click', double1)
    updateView()
}

const goReactivity2 = () => {
    const useState = (init) => {
        let counter = init

        return {
            getCounter() {
                return counter
            },
            setCounter(newVal) {
                counter = newVal
                updateView()
            }
        }
    }

    const {getCounter, setCounter} = useState(4)

    const inc = document.querySelector('#inc2')
    const dbl = document.querySelector('#dbl2')
    const res = document.querySelector('#res2')

    const increment1 = () => {
        setCounter(getCounter() + 1)
    }

    const double1 = () => {
        setCounter(getCounter() * 2)
    }

    const updateView = () => {
        res.innerText = getCounter()
    }

    inc.addEventListener('click', increment1)
    dbl.addEventListener('click', double1)
    updateView()
}

const goReactivity3 = () => {
    const counterState = {
        _value: 2,

        get value() {
            return this._value
        }, 
        set value(newVal) {
            this._value = newVal
            updateView()
        }
    }


    const inc = document.querySelector('#inc3')
    const dbl = document.querySelector('#dbl3')
    const res = document.querySelector('#res3')

    const increment1 = () => {
        counterState.value = counterState.value + 1
    }

    const double1 = () => {
        counterState.value = counterState.value * 2
    }

    const updateView = () => {
        res.innerText = counterState.value
    }

    inc.addEventListener('click', increment1)
    dbl.addEventListener('click', double1)
    updateView()
}

const goReactivity4 = () => {
    const state = {
       counter: 3
    }

    const reff = (obj) => new Proxy(obj, {
        get(target, prop) {
            return target[prop]
        },
        set(target, prop, newVal) {
            target[prop] = newVal
            updateView()
        }
    })

    const counterRef = reff(state)


    const inc = document.querySelector('#inc4')
    const dbl = document.querySelector('#dbl4')
    const res = document.querySelector('#res4')

    const increment1 = () => {
        counterRef.counter = counterRef.counter + 1
    }

    const double1 = () => {
        counterRef.counter = counterRef.counter * 2
    }

    const updateView = () => {
        res.innerText = counterRef.counter
    }

    inc.addEventListener('click', increment1)
    dbl.addEventListener('click', double1)
    updateView()
}

const goReactivity = () => {
    goReactivity1()
    goReactivity2()
    goReactivity3()
    goReactivity4()
}

document.addEventListener('DOMContentLoaded', goReactivity)