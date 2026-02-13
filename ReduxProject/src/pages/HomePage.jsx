import React from 'react'
import ResultGrid from "../components/ResultGrid";
import Searchbar from '../components/SearchBar';
import Tabs from "../components/Tabs";
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

const HomePage = () => {
    const {query} = useSelector(state => (state.search))
  return (
    <div>
    <Searchbar />
      { query != "" ? <>   <Tabs/>
      <ResultGrid /></> : '' }
    </div>
  )
}

export default HomePage
