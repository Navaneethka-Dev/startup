import { useState, useEffect, useCallback, useRef } from 'react'

// Generic data fetching hook
export function useFetch(fetchFn, dependencies = [], options = {}) {
    const { immediate = true, initialData = null } = options

    const [data, setData] = useState(initialData)
    const [loading, setLoading] = useState(immediate)
    const [error, setError] = useState(null)
    const mountedRef = useRef(true)

    const execute = useCallback(async (...args) => {
        try {
            setLoading(true)
            setError(null)
            const result = await fetchFn(...args)
            if (mountedRef.current) {
                setData(result)
            }
            return result
        } catch (err) {
            if (mountedRef.current) {
                setError(err.message || 'An error occurred')
            }
            throw err
        } finally {
            if (mountedRef.current) {
                setLoading(false)
            }
        }
    }, [fetchFn])

    useEffect(() => {
        mountedRef.current = true
        if (immediate) {
            execute()
        }
        return () => {
            mountedRef.current = false
        }
    }, dependencies)

    return { data, loading, error, refetch: execute, setData }
}

// Polling hook for real-time data
export function usePolling(fetchFn, interval = 5000, enabled = true) {
    const { data, loading, error, refetch, setData } = useFetch(fetchFn, [], { immediate: enabled })

    useEffect(() => {
        if (!enabled) return

        const timer = setInterval(refetch, interval)
        return () => clearInterval(timer)
    }, [enabled, interval, refetch])

    return { data, loading, error, refetch, setData }
}

// Debounced value hook
export function useDebounce(value, delay = 300) {
    const [debouncedValue, setDebouncedValue] = useState(value)

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedValue(value)
        }, delay)

        return () => clearTimeout(timer)
    }, [value, delay])

    return debouncedValue
}

// Local storage hook
export function useLocalStorage(key, initialValue) {
    const [storedValue, setStoredValue] = useState(() => {
        try {
            const item = window.localStorage.getItem(key)
            return item ? JSON.parse(item) : initialValue
        } catch (error) {
            console.error(`Error reading localStorage key "${key}":`, error)
            return initialValue
        }
    })

    const setValue = useCallback((value) => {
        try {
            const valueToStore = value instanceof Function ? value(storedValue) : value
            setStoredValue(valueToStore)
            window.localStorage.setItem(key, JSON.stringify(valueToStore))
        } catch (error) {
            console.error(`Error setting localStorage key "${key}":`, error)
        }
    }, [key, storedValue])

    const removeValue = useCallback(() => {
        try {
            window.localStorage.removeItem(key)
            setStoredValue(initialValue)
        } catch (error) {
            console.error(`Error removing localStorage key "${key}":`, error)
        }
    }, [key, initialValue])

    return [storedValue, setValue, removeValue]
}

// Toggle hook
export function useToggle(initialValue = false) {
    const [value, setValue] = useState(initialValue)

    const toggle = useCallback(() => setValue(v => !v), [])
    const setTrue = useCallback(() => setValue(true), [])
    const setFalse = useCallback(() => setValue(false), [])

    return [value, toggle, setTrue, setFalse]
}

// Previous value hook
export function usePrevious(value) {
    const ref = useRef()

    useEffect(() => {
        ref.current = value
    }, [value])

    return ref.current
}

// Click outside hook
export function useClickOutside(ref, handler) {
    useEffect(() => {
        const listener = (event) => {
            if (!ref.current || ref.current.contains(event.target)) {
                return
            }
            handler(event)
        }

        document.addEventListener('mousedown', listener)
        document.addEventListener('touchstart', listener)

        return () => {
            document.removeEventListener('mousedown', listener)
            document.removeEventListener('touchstart', listener)
        }
    }, [ref, handler])
}

// Window size hook
export function useWindowSize() {
    const [size, setSize] = useState({
        width: window.innerWidth,
        height: window.innerHeight
    })

    useEffect(() => {
        const handleResize = () => {
            setSize({
                width: window.innerWidth,
                height: window.innerHeight
            })
        }

        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [])

    return size
}

// Media query hook
export function useMediaQuery(query) {
    const [matches, setMatches] = useState(
        () => window.matchMedia(query).matches
    )

    useEffect(() => {
        const mediaQuery = window.matchMedia(query)
        const handler = (event) => setMatches(event.matches)

        mediaQuery.addEventListener('change', handler)
        return () => mediaQuery.removeEventListener('change', handler)
    }, [query])

    return matches
}

// Countdown timer hook
export function useCountdown(initialSeconds, onComplete) {
    const [seconds, setSeconds] = useState(initialSeconds)
    const [isRunning, setIsRunning] = useState(false)

    useEffect(() => {
        if (!isRunning || seconds <= 0) {
            if (seconds <= 0 && isRunning) {
                setIsRunning(false)
                onComplete?.()
            }
            return
        }

        const timer = setInterval(() => {
            setSeconds(s => s - 1)
        }, 1000)

        return () => clearInterval(timer)
    }, [isRunning, seconds, onComplete])

    const start = useCallback(() => setIsRunning(true), [])
    const pause = useCallback(() => setIsRunning(false), [])
    const reset = useCallback(() => {
        setSeconds(initialSeconds)
        setIsRunning(false)
    }, [initialSeconds])

    const formatTime = () => {
        const mins = Math.floor(seconds / 60)
        const secs = seconds % 60
        return `${mins}:${secs.toString().padStart(2, '0')}`
    }

    return { seconds, isRunning, start, pause, reset, formatTime }
}

export default useFetch
