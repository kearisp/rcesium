import {createContext, useContext} from "react";
import {Viewer} from "cesium";


type CesiumContextType = {
    viewer: Viewer;
};

export const CesiumContext = createContext<CesiumContextType>({
    viewer: null!
});

export const useCesiumContext = () => useContext(CesiumContext);
