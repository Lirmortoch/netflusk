import { useState, useRef, useLayoutEffect } from "react"

import useOnClickOutside from "../../../hooks/useOnClickOutside";
import useDetectDevice from "../../../hooks/useDetectDevice";
import useAnimation from '../../../hooks/useAnimation';

const useDropdown = (dropdownType, isSmart = false, smartOptions = {}, hasArrow = false, dropdownStyles, dropdownContentStyles) => {
  const [show, setShow] = useState(false);
  const [tooClose, setTooClose] = useState({ isTrue: false, direction: '' });
  const [dropdownPosition, setDropdownPosition] = useState(null);

  const { mounted, visible } = useAnimation(show);
  const device = useDetectDevice();

  const dropdownRef = useRef(null);
  const dropdownContentRef = useRef(null);
  const dropdownBtnRef = useRef(null);

  const handleSetDropDownPosition = () => {
    if (!mounted || !isSmart || !dropdownBtnRef.current || !dropdownContentRef.current) return;

    const btnRect = dropdownBtnRef.current.getBoundingClientRect();
    const contentWidth = dropdownContentRef.current.offsetWidth;

    let idealLeft = smartOptions.onMiddle
      ? Math.ceil(btnRect.left + btnRect.width / 2 - contentWidth / 2)
      : btnRect.left;

    const distanceToRight = window.innerWidth - (idealLeft + contentWidth);
    const distanceToLeft = idealLeft;

    let direction = '';
    let isTrue = false;

    if (distanceToRight < 15) {
      direction = 'right';
      isTrue = true;
    } else if (distanceToLeft < 15) {
      console.log('here')
      direction = 'left';
      isTrue = true;
    }
    
    let left = idealLeft;
    let top = btnRect.bottom;

    if (isTrue) {
      const buttonsPadding = parseFloat(getComputedStyle(dropdownBtnRef.current).getPropertyValue('padding-right'));

      if (direction === 'right') left = btnRect.right - contentWidth - (buttonsPadding / 4);
      else if (direction === 'left') left = btnRect.left + (buttonsPadding / 4);
    }

    setTooClose({ isTrue, direction });
    setDropdownPosition({
      position: 'absolute',
      top: `${top}px`,
      left: `${left}px`,
    });
  }

  useLayoutEffect(() => {
    handleSetDropDownPosition();

    window.addEventListener('resize', handleSetDropDownPosition);
    return () => {
      window.removeEventListener('resize', handleSetDropDownPosition);
    }
  }, [mounted]);

  useOnClickOutside([dropdownRef, dropdownBtnRef], () => setShow(false), dropdownType !== 'hover' && show);

  const handleToggleDropdown = () => setShow(prevShow => !prevShow);
  const handleOpenDropdown = () => setShow(true);
  const handleCloseDropdown = () => setShow(false);

  let buttonEvents = {}
  let wrapperEvents = {}

  if (device === 'tablet' || device === 'mobile') {
    buttonEvents = { onClick: handleToggleDropdown }
  }
  else if (dropdownType === 'click') {
    buttonEvents = { onClick: handleToggleDropdown }
  }
  else if (dropdownType === 'hover') {
    wrapperEvents = { onMouseEnter: handleOpenDropdown, onMouseLeave: handleCloseDropdown }

    if (isSmart) {
      buttonEvents = { onMouseEnter: handleOpenDropdown, onMouseLeave: handleCloseDropdown }
    }
  }

  let additionalClasses = `${tooClose.isTrue ? 'tooClose-' + tooClose.direction + ' ' : ''}${show ? 'open' : ''}`;

  if (isSmart) {
    let smartOptionsClass = '';
    const smartOptionsArray = Object.entries(smartOptions);

    smartOptionsArray.forEach((item, idx) => {
      if (item) {
        const temp = item[0].slice(2).toLowerCase();
        smartOptionsClass += temp === 'middle' ? `drop-on-${temp}` : `drop-${temp}`;
      }
      if (smartOptionsArray.length > 1 && idx !== smartOptionsArray.length - 1) smartOptionsClass += ' ';
    });

    additionalClasses = `${tooClose.isTrue ? 'tooClose-' + tooClose.direction + ' ' : ''}${visible ? 'open' : ''} smart${smartOptionsClass === '' ? '' : ` ${smartOptionsClass}`}`;
  }

  const dropdownClass = [dropdownStyles, dropdownContentStyles, additionalClasses].join(' ');

  return {
    show,
    mounted,
    visible,
    tooClose,
    dropdownPosition,

    dropdownRef,
    dropdownContentRef,
    dropdownBtnRef,

    wrapperEvents,
    buttonEvents,

    dropdownClass,
  }
}

export default useDropdown;