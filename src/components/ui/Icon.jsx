const paths = {
  arrow: 'M3 12h17m-6-6 6 6-6 6',
  home: 'm3 11 9-8 9 8M5 10v10h5v-6h4v6h5V10',
  chevron: 'm6 9 6 6 6-6',
  play: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm-2.5-14 6 4-6 4V8Z',
  candlesticks: 'M5 3v4m0 9v5m-2-14h4v9H3zM12 1v3m0 9v5m-2-14h4v9h-4zM19 5v5m0 8v5m-2-13h4v8h-4z',
  bars: 'M2 21h20M4 17v-5h4v5zM10 17V8h4v9zM16 17V3h4v14z',
  trend: 'm2 20 7-8 5 3 7-10m-6 0h6v6',
  bullion: 'M8 4h8l3 6H5l3-6ZM4 13h5l3 6H1l3-6Zm11 0h5l3 6H12l3-6Z',
  bitcoin: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM8 8h6a2 2 0 1 1 0 4H9m5 0a2 2 0 1 1 0 4H8m2-8v8m1-11v3m3-3v3m-3 8v3m3-3v3',
  database: 'M4 6c0-2 4-3 8-3s8 1 8 3-4 3-8 3-8-1-8-3Zm0 0v12c0 2 4 3 8 3s8-1 8-3V6M4 12c0 2 4 3 8 3s8-1 8-3',
  chip: 'M5 5h14v14H5V5Zm3-3v3m4-3v3m4-3v3M8 19v3m4-3v3m4-3v3M2 8h3m-3 4h3m-3 4h3m14-8h3m-3 4h3m-3 4h3M8 15l2-6 2 6m-3.2-2.2h2.4M15.5 9v6',
  eye: 'M2 12s4.2-6.5 10-6.5S22 12 22 12s-4.2 6.5-10 6.5S2 12 2 12Zm13.25 0a3.25 3.25 0 1 1-6.5 0 3.25 3.25 0 0 1 6.5 0Z',
  person: 'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21a8 8 0 0 1 16 0',
  crown: 'm2 5 5 5 5-7 5 7 5-5-3 12H5L2 5Zm3 15h14',
  graduation: 'm1.5 8 10.5-4 10.5 4L12 12 1.5 8ZM5 9.5V16c4 3 10 3 14 0V9.5m3.5-1.5v8',
  calendar: 'M4 5h16v16H4zM4 9h16M8 3v4m8-4v4M8 13h2m4 0h2m-8 4h2m4 0h2',
  people: 'M14.5 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0ZM3 21a8 8 0 0 1 16 0M17.5 4.5a3 3 0 0 1 0 6m1.5 3a6 6 0 0 1 3 5.2',
  check: 'm5 12 4 4L19 6',
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'm6 6 12 12M18 6 6 18',
}

export default function Icon({ name, className }) {
  return (
    <svg className={className} width="24" height="24" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true" focusable="false">
      {name === 'exchange' ? (
        <>
          <path d={paths.arrow} transform="translate(0 -5)" />
          <path d={paths.arrow} transform="translate(24 29) rotate(180)" />
        </>
      ) : <path d={paths[name]} />}
    </svg>
  )
}
