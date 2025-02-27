import { Component } from "react";
import {
  TimelineContainer,
  ListContainer,
  ListItem,
  ListYear,
  StatusShape,
  Start,
  End,
  Line,
  Continue,
} from "../styles/About";

type DumbbellData = {
  metric: string;
  low: number;
  high: number;
};

interface TimelineProps {
  data: DumbbellData[];
}

class TimelineList extends Component<TimelineProps> {
  render() {
    return (
      <TimelineContainer>
        <ListContainer>
          {this.props.data.reverse().map((work, index) => (
            <ListItem key={index}>
              <ListYear>
                <h3>{work.low}</h3>
                <StatusShape>
                  <Start />
                  {work.low !== work.high && (
                    <>
                      <Line></Line>
                      {work.high !== 2025 ? <End /> : <Continue />}
                    </>
                  )}
                </StatusShape>
                {work.low !== work.high && work.high !== 2025 && (
                  <h3>{work.high}</h3>
                )}
              </ListYear>
              <p>{work.metric}</p>
            </ListItem>
          ))}
        </ListContainer>
      </TimelineContainer>
    );
  }
}

export default TimelineList;
