import styles from './clock.module.css';
import { useEffect, useState } from 'react';

function Clock(){

    const [hour, setHour] = useState(new Date().getHours());
    const [minutes, setMinutes] = useState(new Date().getMinutes());
    const [seconds, setSeconds] = useState(new Date().getSeconds());

    useEffect(
        () => {
            const timerInterval = setInterval(function(){
                setSeconds(s => new Date().getSeconds());
                setMinutes(m => new Date().getMinutes());
                setHour(h => new Date().getHours());
            }, 1000);

            return (
                () => {
                    clearInterval(timerInterval);
                }
            );
        }
    , []);

    return (
        <div id={styles.clockDiv}>
            <div className={styles.test} id={styles.counters}>
                <span id={styles.hour} className={styles.digits}>{String(hour).padStart(2, "0")}:</span>
                <span id={styles.minute} className={styles.digits}>{String(minutes).padStart(2, "0")}:</span>
                <span id={styles.second} className={styles.digits}>{String(seconds).padStart(2, "0")}</span>
            </div>
        </div>
    );
}

export default Clock;