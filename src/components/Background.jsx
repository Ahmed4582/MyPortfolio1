const AnimatedBackground = () => {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div className="absolute -right-[18rem] -top-[22rem] h-[48rem] w-[48rem] rounded-full bg-[rgba(143,199,190,0.055)] blur-[120px]" />
      <div className="absolute -left-[22rem] top-[38%] h-[42rem] w-[42rem] rounded-full bg-[rgba(180,167,214,0.04)] blur-[120px]" />
      <div className="absolute inset-0 opacity-[0.018] [background-image:linear-gradient(rgba(242,240,234,0.35)_1px,transparent_1px),linear-gradient(90deg,rgba(242,240,234,0.35)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:linear-gradient(to_bottom,black,transparent_72%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_85%_55%_at_50%_-10%,rgba(143,199,190,0.035),transparent_70%)]" />
    </div>
  );
};

export default AnimatedBackground;
