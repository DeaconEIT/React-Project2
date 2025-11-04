import React, { useState } from 'react';
import FormCourtesyPhone from './FormCourtesyPhone';
import FormCost from './FormCost';

function CourtesyPhonePage() {
  const [phoneBorrow, setPhoneBorrow] = useState(0);
  const [chargerBorrow, setChargerBorrow] = useState(0);

  return (
    <>
      <FormCourtesyPhone
        phoneBorrow={phoneBorrow}
        setPhoneBorrow={setPhoneBorrow}
        chargerBorrow={chargerBorrow}
        setChargerBorrow={setChargerBorrow}
      />
      <FormCost
        phoneBorrow={phoneBorrow}
        chargerBorrow={chargerBorrow}
      />
    </>
  );
}

export default CourtesyPhonePage;
