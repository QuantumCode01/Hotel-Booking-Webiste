import React from 'react'
import Hero from '../components/Hero'
import Featuredsection from '../components/Featuredsection'
import Exclusiveoffers from '../components/Exclusiveoffers'
import Guesttestimonials from '../components/Guesttestimonials'
import Newsletter from '../components/Newsletter'
export default function Home() {
  return (
    <div>
      <Hero/>
      <Featuredsection/>
      <Exclusiveoffers/>
      <Guesttestimonials/>
    <Newsletter/>
    </div>
  )
}
