import React from 'react'

const MenuCard = ({ emoji, name, votes ,isTop,onVote}) => {
  return (
    <li className={`card${isTop? " is-top":""} `}>
      <div className="card__emoji">
        {emoji}
      </div>
      <div className="card__name">{name}</div>
      <div className="card__votes">{votes}</div>
      <button type='button' className='card__btn' aria-label={name + ' 투표하기'} onClick={onVote}>투표하기</button>
    </li>
  )
}

export default MenuCard