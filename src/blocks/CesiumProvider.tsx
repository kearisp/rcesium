import React, {useId, useState, useRef, useCallback, useLayoutEffect, Ref, PropsWithChildren} from "react";
import {Viewer} from "cesium";
import {CesiumContext} from "./CesiumContext";


type CesiumProviderProps = PropsWithChildren<Viewer.ConstructorOptions>;

export const CesiumProvider: React.FC<CesiumProviderProps> = (props) => {
    const {
        children,
        ...rest
    } = props;

    const id = useId();
    const [viewer, setViewer] = useState<Viewer>();
    const rootRef = useRef<HTMLDivElement>(null);

    // const handleContainer = useCallback((root: HTMLDivElement) => {
    //     const viewer = new Viewer(root);
    //
    //     setViewer(viewer);
    //
    //     return () => {
    //         console.log(">_<_<");
    //
    //         viewer.destroy();
    //     };
    // }, []);

    useLayoutEffect(() => {
        if(!rootRef.current) {
            return;
        }

        const viewer = new Viewer(rootRef.current, rest);

        setViewer(viewer);

        return () => {
            viewer.destroy();
        };
    }, []);

    return (
        <div ref={rootRef} id={id}>
            {viewer && (
                <CesiumContext value={{viewer}}>
                    {children}
                </CesiumContext>
            )}
        </div>
    );
};
