import React, {Component} from "react";
import {ChildExport} from './exportChild.jsx';

export class Child extends Component{
    render(){
        return(
            <>
            <div id="childID">
                <h2 className="chd">Child Class Here...</h2>
            </div>

            <ChildExport />
            <Parent/>
            </>
        );
    }
}


export class Parent extends Component{
    render(){
        return(
            <>
            <div id="parentcls">
                <h2 className="pt">Parent Class Here...</h2>
            </div>
            </>
        );
    }
}

