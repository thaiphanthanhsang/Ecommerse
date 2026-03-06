import CountdownTimer from '@components/CountdownTimer/CountdownTimer';
import Button from '@components/Button/Button';
import styles from './styles.module.scss';

function CountdownBanner() {
    const { container, containerTimer, title, btnBox } = styles;
    const targetDate = '2026-10-20T00:00:00';
    return (
        <div className={container}>
            <div className={containerTimer}>
                <CountdownTimer targetDate={targetDate} />
            </div>
            <p className={title}>The classics make a comeback</p>
            <div className={btnBox}>
                <Button content={'Buy now'} />
            </div>
        </div>
    );
}

export default CountdownBanner;
