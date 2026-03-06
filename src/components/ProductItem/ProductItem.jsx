import styles from './styles.module.scss';
import reloadIcon from '@icons/svgs/reloadIcon.svg';
import heartIcon from '@icons/svgs/heartIcon.svg';
import cartIcon from '@icons/svgs/cartIcon.svg';

function ProductItem({ src, prevSrc, name, priceC }) {
    const { boxImg, showImg, boxIcon, showIcon, title, price } = styles;
    return (
        <div>
            <div className={boxImg}>
                <img src={src} alt="" />

                <img src={prevSrc} alt="" className={showImg} />
                <div className={showIcon}>
                    <div className={boxIcon}>
                        <img src={cartIcon} />
                    </div>
                    <div className={boxIcon}>
                        <img src={heartIcon} />
                    </div>
                    <div className={boxIcon}>
                        <img src={reloadIcon} />
                    </div>
                    <div className={boxIcon}>
                        <img src={cartIcon} />
                    </div>
                </div>
            </div>
            <div className={title}>{name}</div>
            <div className={price}>${priceC}</div>
        </div>
    );
}

export default ProductItem;
