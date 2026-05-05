import React, { useEffect } from 'react'
import Button from '../../component/ui/Button'
import { setTitle, setSubtitle } from '../../features/formSlicer'
import { useDispatch, useSelector } from 'react-redux'
import Table from '../../component/ui/Table'
import { useNavigate } from 'react-router-dom'

export default function Preview() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const formData =  useSelector((state) => state.form)
  useEffect(() => {
    dispatch(setTitle("Review & confirm"));
    dispatch(setSubtitle("Everything looks right? Go ahead and submit"));
  }, [])

  return (
    <div className='preview'>
      <Table data={formData.personInfo}>BASIC INFO</Table>
      <Table data={formData.address}>ADDRESS</Table>
      <Table data={formData.company}>COMPANY</Table>
      <div className='buttons'>
        <Button type={"back"} onClick={() => navigate(-1)}>Back</Button>
        <Button type={"submit"} onClick={() => navigate("/submited")}>Submit</Button>
      </div>
    </div>
  )
}
