import React from 'react'
import Layout from './Home/layout'
import ProductsSection from './Home/BestSellers'
import TopRated from './Home/TopRated'
import NewsletterSection from './Home/NewsLatter'
import Footer from './Home/Footer'
import FeedbackForm from './Home/FeedBacks'
import DealsSection from './Home/Deals'

const page = () => {
  return (
    <div>
      <Layout/>
      <ProductsSection/>
      <TopRated/>
      <DealsSection/>
      <NewsletterSection/>
      <FeedbackForm/>
      <Footer/>
    </div>
  )
}

export default page
