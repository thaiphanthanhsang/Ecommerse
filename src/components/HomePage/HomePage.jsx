import Header from '@components/Header/Header';
import Banner from '@components/Banner/Banner';
import Info from '@components/Info/Info';

import AdvanceHeadling from '@components/AdvanceHeadling/AdvanceHeadling';
import HeadingListProduct from '@components/HeadingListProduct/HeadingListProduct';
import styles from './styles.module.scss';
import PopularProduct from '@components/PopularProduct/PopularProduct';
import { useEffect, useState } from 'react';
import { getProducts } from '@/apis/productsService';
import SaleHomePage from '@components//SaleHomePage/SaleHomePage';
function HomePage() {
    const [listProducts, setlistProducts] = useState([]);

    useEffect(() => {
        getProducts().then((res) => {
            setlistProducts(res.contents);
        });
    }, []);

    const { container } = styles;
    return (
        <>
            <div className={container}>
                <Header />
                <Banner />
                <Info />
                <AdvanceHeadling />
                <HeadingListProduct data={listProducts.slice(0, 2)} />
                <PopularProduct data={listProducts.slice(2, listProducts.length)} />
                <SaleHomePage />
            </div>
        </>
    );
}

export default HomePage;
