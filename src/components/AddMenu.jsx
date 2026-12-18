import { useRef } from 'react'

const AddMenu = ({ onAdd }) => {

  const inputRef = useRef(null)
  const handleSubmit = (e) => {
    e.preventDefault()

    const name = inputRef.current.value.trim()

    if (!name) {
      inputRef.current.focus()
      return
    }

    onAdd(name)
    inputRef.current.value = ''
    inputRef.current.focus()
  }
  return (
    <form className='add' onSubmit={handleSubmit}>
      <input
        type="text"
        ref={inputRef}
        aria-label="추가할 아이템"
        placeholder="추가할 아이템을 입력하세요" />
      <button type='submit'>추가</button>
    </form>
  )
}

export default AddMenu
