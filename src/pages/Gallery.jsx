import React from "react";
import FluidGlass from "../components/FluidGlass";
import ScrollFloat from "../components/ScrollFloat";
import GridMotion from "../components/GridMotion";
import img from "../assets/img/gallery/gallery";

// note: you'll need to make sure the parent container of this component is sized properly
// const items = [
//   'Code Any Time',
//   <div key='jsx-item-1'>Code Any Time</div>,
//   <div key="code-any-time">
//     <img src={img.code_any_time1} alt="Code Any Time" />
//   </div>,
//   'Item 2',
//   <div key='jsx-item-2'>Sherlocked</div>,
//   <div key="code-any-time">
//     <img src={img.shrelocked1} alt="Sherlocked" />
//   </div>,
//   'Item 3',
//   <div key='jsx-item-3'>Hour of Code</div>,
//   <div key="hour_of_code">
//     <img src={img.hour_of_code1} alt="hour_of_code" />
//   </div>,
//   'Item 4',
//   <div key='jsx-item-1'>Code Any Time</div>,
//   <div key="code-any-time">
//     <img src={img.code_any_time1} alt="Code Any Time" />
//   </div>,
//   'Item 2',
//   <div key='jsx-item-1'>Sherlocked</div>,
//   <div key="code-any-time">
//     <img src={img.code_any_time1} alt="Code Any Time" />
//   </div>,
//   'Item 2',
//   <div key='jsx-item-1'>Sherlocked</div>,
//   <div key="code-any-time">
//     <img src={img.code_any_time1} alt="Code Any Time" />
//   </div>,
//   'Item 2',
//   <div key='jsx-item-1'>Sherlocked</div>,
//   <div key="code-any-time">
//     <img src={img.code_any_time1} alt="Code Any Time" />
//   </div>,
//   'Item 2',
//   <div key='jsx-item-1'>Sherlocked</div>,
//   <div key="code-any-time">
//     <img src={img.code_any_time1} alt="Code Any Time" />
//   </div>,
//   'Item 2',
//   <div key='jsx-item-1'>Sherlocked</div>,
//   <div key="code-any-time">
//     <img src={img.code_any_time1} alt="Code Any Time" />
//   </div>,
//   'Item 2',
//   <div key='jsx-item-1'>Sherlocked</div>,
//   <div key="code-any-time">
//     <img src={img.code_any_time1} alt="Code Any Time" />
//   </div>,

// ];

const Gallery = () => {
  return (
    <div className="w-full">
      {/* gallery-text-gridmotion container start */}
      <div className="h-[30vh] sm:h-[50vh] relative overflow-hidden">
        <div className="h-[30vh] sm:h-[50vh] relative overflow-hidden">
          {/* <GridMotion items={items} /> */}
        </div>
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <FluidGlass
            mode="lens" // or "bar", "cube"
            lensProps={{
              scale: 0.25,
              ior: 1.15,
              thickness: 5,
              chromaticAberration: 0.1,
              anisotropy: 0.01,
            }}
          />
        </div>
      </div>
      {/* gallery-text-gridmotion container end */}

      {/* Prodigy-24 start */}
      <div className="w-full">
        <div className="prodigy-text-container h-[30vh] sm:h-[50vh] flex items-center justify-center">
          Prodigy 24
        </div>
      </div>
      {/* Prodigy-24 end */}
    </div>
  );
};

export default Gallery;
