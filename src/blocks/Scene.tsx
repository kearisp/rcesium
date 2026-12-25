import React, {useEffect} from "react";
import {useCesiumContext} from "../blocks/CesiumContext";


export const Scene: React.FC = () => {
    const {
        viewer
    } = useCesiumContext();

    useEffect(() => {

    }, [viewer]);

    return (
        <></>
    );
};
