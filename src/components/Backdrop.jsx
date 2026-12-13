// fixed drafting table: paper, parallax grid, grain
export default function Backdrop() {
  return (
    <>
      <div className="paper" aria-hidden="true" />
      <div className="bgrid" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
    </>
  );
}
