            Sample start = body.states[i], end = body.states[i+1];
            D3 v1 = body==flown && chosen.burn==(i+1)*h ? coast.states[i+1].V : end.V;
            D3 b = start.V*h;
            D3 c = (end.R-start.R)*3-b*2-v1*h;
            D3 d = (start.R-end.R)*2+b+v1*h;
            return velocity ? (b+(c*2+d*(3*u))*u)*(1/h) : start.R+(b+(c+d*u)*u)*u;
